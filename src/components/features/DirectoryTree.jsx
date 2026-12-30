/**
 * @file DirectoryTree.jsx
 * @description 可交互折叠的脚手架目录树组件，展示每一层的职责说明。
 */

import { useState } from 'react';
import { ChevronDown, ChevronRight, FileText, Folder } from 'lucide-react';

function TreeNode({ node, depth = 0, defaultExpanded = true }) {
  const isDir = node.type === 'dir' && Array.isArray(node.children) && node.children.length > 0;
  const [expanded, setExpanded] = useState(defaultExpanded && depth < 2);

  return (
    <div>
      <div
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4 py-2 px-3 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-800/70 transition-colors"
        style={{ paddingLeft: `${depth * 18 + 12}px` }}
      >
        <div className="flex items-center gap-2 min-w-0">
          {isDir ? (
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
              aria-label={`${expanded ? '收起' : '展开'} ${node.name}`}
              className="flex items-center gap-1.5 text-left font-mono text-sm font-medium text-neutral-900 dark:text-neutral-100 cursor-pointer whitespace-nowrap"
            >
              {expanded ? (
                <ChevronDown className="w-3.5 h-3.5 text-neutral-500 shrink-0" />
              ) : (
                <ChevronRight className="w-3.5 h-3.5 text-neutral-500 shrink-0" />
              )}
              <Folder className="w-3.5 h-3.5 text-blue-700 dark:text-blue-400 shrink-0" />
              <span>{node.name}</span>
            </button>
          ) : (
            <span className="flex items-center gap-1.5 pl-5 font-mono text-sm text-neutral-800 dark:text-neutral-200 whitespace-nowrap">
              <FileText className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
              <span>{node.name}</span>
            </span>
          )}
        </div>
        <span className="text-xs text-neutral-500 dark:text-neutral-400 pl-5 sm:pl-0 sm:text-right">
          {node.role}
        </span>
      </div>
      {isDir && expanded ? (
        <div>
          {node.children.map((child) => (
            <TreeNode
              key={`${node.name}-${child.name}`}
              node={child}
              depth={depth + 1}
              defaultExpanded={depth < 1}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}

export default function DirectoryTree({ tree = [] }) {
  return (
    <div className="border border-neutral-200 dark:border-neutral-800 rounded-lg bg-white dark:bg-neutral-900 overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-neutral-200 dark:border-neutral-800 text-xs text-neutral-500 dark:text-neutral-400">
        <span className="font-medium text-neutral-700 dark:text-neutral-300">目录与模块路径</span>
        <span className="hidden sm:inline">职责说明</span>
      </div>
      <div className="py-2 divide-y divide-neutral-100 dark:divide-neutral-800/50">
        {tree.map((node) => (
          <TreeNode key={node.name} node={node} depth={0} defaultExpanded={true} />
        ))}
      </div>
    </div>
  );
}
