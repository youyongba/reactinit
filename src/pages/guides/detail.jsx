/**
 * @file pages/guides/detail.jsx
 * @description SSG 指南详情页（对应 actions/guides/detail.js 与 reducers/guides/detail.js）。
 */

import { useEffect } from 'react';
import { Link, useParams } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowLeft } from 'lucide-react';
import EmptyState from '../../components/common/EmptyState.jsx';
import RouteMetaHead from '../../components/common/RouteMetaHead.jsx';
import { setActiveGuideSlug } from '../../actions/guides/detail.js';
import { selectAllGuides, selectGuideBySlug } from '../../selectors.js';

export default function GuideDetailPage() {
  const { slug } = useParams();
  const dispatch = useDispatch();
  const guide = useSelector(selectGuideBySlug(slug));
  const allGuides = useSelector(selectAllGuides);

  useEffect(() => {
    dispatch(setActiveGuideSlug(slug));
  }, [dispatch, slug]);

  if (!guide) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
        <EmptyState
          title="未找到该架构文档"
          description={`路径 /guides/${slug} 对应的文档不存在或已被移除。`}
        />
        <div className="mt-6 text-center">
          <Link to="/guides" className="text-sm font-medium text-blue-700 dark:text-blue-400 hover:underline">
            返回架构指南列表
          </Link>
        </div>
      </div>
    );
  }

  const otherGuides = allGuides.filter((item) => item.slug !== guide.slug);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
      <RouteMetaHead title={`${guide.title} — ArchKit`} description={guide.summary} />

      <div className="mb-6 sm:mb-8">
        <Link
          to="/guides"
          className="inline-flex items-center gap-1.5 text-sm text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>返回架构指南</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
        <article className="lg:col-span-8 min-w-0">
          <header className="pb-6 sm:pb-8 border-b border-neutral-200 dark:border-neutral-800">
            <div className="text-xs text-neutral-500 dark:text-neutral-400 flex items-center gap-2 flex-wrap">
              <span>{guide.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{guide.readingTime}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">更新于 {guide.updatedAt}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono">{guide.renderMode}</span>
            </div>
            <h1 className="mt-3 text-2xl sm:text-4xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50 leading-tight">
              {guide.title}
            </h1>
            <p className="mt-3 text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
              {guide.summary}
            </p>
          </header>

          <div className="mt-8 sm:mt-10 space-y-8 sm:space-y-10">
            {guide.sections.map((section, idx) => (
              <section key={section.heading}>
                <h2 className="text-lg sm:text-xl font-semibold text-neutral-900 dark:text-neutral-50">
                  <span className="font-mono text-sm text-neutral-400 mr-2 tabular-nums">
                    0{idx + 1}.
                  </span>
                  {section.heading}
                </h2>
                <p className="mt-3 text-sm sm:text-[15px] text-neutral-700 dark:text-neutral-300 leading-7">
                  {section.body}
                </p>
                {section.code ? (
                  <pre className="mt-4 p-4 rounded-lg bg-neutral-900 text-neutral-100 border border-neutral-800 overflow-x-auto h5-scroll text-xs font-mono leading-relaxed">
                    <code>{section.code}</code>
                  </pre>
                ) : null}
              </section>
            ))}
          </div>
        </article>

        <aside className="lg:col-span-4 space-y-6">
          <div className="lg:sticky lg:top-24 space-y-6">
            <div className="p-5 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900">
              <h2 className="text-xs font-semibold text-neutral-900 dark:text-neutral-100 mb-3">
                本页章节
              </h2>
              <ol className="space-y-2 text-sm text-neutral-600 dark:text-neutral-400">
                {guide.sections.map((section, idx) => (
                  <li key={section.heading} className="flex items-start gap-2">
                    <span className="font-mono text-xs text-neutral-400 mt-0.5 tabular-nums">
                      0{idx + 1}
                    </span>
                    <span>{section.heading}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <h2 className="text-xs font-semibold text-neutral-900 dark:text-neutral-100 mb-3 px-1">
                其他架构文档
              </h2>
              <ul className="divide-y divide-neutral-200 dark:divide-neutral-800 border-t border-b border-neutral-200 dark:border-neutral-800">
                {otherGuides.map((item) => (
                  <li key={item.slug}>
                    <Link
                      to={`/guides/${item.slug}`}
                      className="block py-3 px-1 hover:text-blue-700 dark:hover:text-blue-400"
                    >
                      <div className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
                        {item.title}
                      </div>
                      <div className="mt-0.5 text-xs text-neutral-500 dark:text-neutral-400">
                        {item.categoryLabel} · {item.readingTime}
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
