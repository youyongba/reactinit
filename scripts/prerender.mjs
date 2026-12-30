/**
 * @file prerender.mjs
 * @description 构建期 SSG 预渲染脚本：为 routes.meta.js 中标记 prerender: true 的路由生成静态 HTML。
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { ROUTE_META } from '../src/routes.meta.js';
import { getPrerenderPaths } from '../src/utils/routeUtils.js';
import { serializeStateForHtml } from '../src/utils/formatters.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.resolve(rootDir, 'dist');
const serverEntryPath = path.resolve(rootDir, '.ssr-build/entry-server.js');
const templatePath = path.resolve(distDir, 'index.html');

function escapeAttr(text = '') {
  return String(text).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

async function runPrerender() {
  if (!fs.existsSync(templatePath)) {
    throw new Error('缺少 dist/index.html，请先执行 vite build');
  }
  if (!fs.existsSync(serverEntryPath)) {
    throw new Error('缺少 .ssr-build/entry-server.js，请先执行 vite build --ssr');
  }

  const template = fs.readFileSync(templatePath, 'utf-8');
  const { render } = await import(pathToFileURL(serverEntryPath).href);
  const paths = getPrerenderPaths(ROUTE_META);

  for (const routePath of paths) {
    const { appHtml, preloadedState, meta, route } = render(routePath);
    const safeTitle = escapeAttr(meta.title);
    const safeDesc = escapeAttr(meta.description);
    const stateScript = `<script>window.__PRELOADED_STATE__=${serializeStateForHtml(preloadedState)}</script>`;

    let html = template
      .replace(/<title>.*?<\/title>/s, `<title>${safeTitle}</title>`)
      .replace(
        /<meta name="description" content=".*?"\s*\/?>/s,
        `<meta name="description" content="${safeDesc}" />`
      )
      .replace(
        /<meta property="og:title" content=".*?"\s*\/?>/s,
        `<meta property="og:title" content="${safeTitle}" />`
      )
      .replace(
        /<meta property="og:description" content=".*?"\s*\/?>/s,
        `<meta property="og:description" content="${safeDesc}" />`
      )
      .replace('<!--app-head-->', `<meta name="render-mode" content="SSG" />`)
      .replace('<!--ssr-route-->', escapeAttr(route))
      .replace('<!--app-html-->', appHtml)
      .replace('<!--preloaded-state-->', stateScript);

    const outputFile =
      routePath === '/'
        ? path.join(distDir, 'index.html')
        : path.join(distDir, routePath.replace(/^\/+/, ''), 'index.html');

    fs.mkdirSync(path.dirname(outputFile), { recursive: true });
    fs.writeFileSync(outputFile, html, 'utf-8');
    console.log(`[SSG] generated ${path.relative(rootDir, outputFile)} (${routePath})`);
  }
}

runPrerender().catch((err) => {
  console.error('[SSG] 预渲染失败:', err);
  process.exit(1);
});
