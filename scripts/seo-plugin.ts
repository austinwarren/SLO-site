import type { Plugin } from 'vite';
import { getMetaTags, getRouteSeo, getStructuredData, routeSeo, structuredDataId } from '../src/seo';

const escapeHtml = (value: string) => value.replace(/[&<>"']/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character]!);

function renderHead(html: string, pathname: string) {
  const seo = getRouteSeo(pathname);
  if (!seo) return html;
  // Replace only SEO tags; preserve fonts, Vite assets, and other head content.
  const cleaned = html
    .replace(/<title\b[^>]*>[\s\S]*?<\/title>/gi, '')
    .replace(/<meta\b[^>]*(?:name|property)=["'](?:description|keywords|robots|og:[^"']+|twitter:[^"']+)["'][^>]*>/gi, '')
    .replace(/<link\b[^>]*rel=["']canonical["'][^>]*>/gi, '')
    .replace(new RegExp(`<script\\b[^>]*id=["']${structuredDataId}["'][^>]*>[\\s\\S]*?<\\/script>`, 'gi'), '')
    .replace(/\n[ \t]*(?=\n)/g, '');
  const tags = getMetaTags(pathname).map((attributes) =>
    `<meta ${Object.entries(attributes).map(([key, value]) => `${key}="${escapeHtml(value)}"`).join(' ')} />`,
  );
  const json = JSON.stringify(getStructuredData(pathname)).replace(/</g, '\\u003c');
  return cleaned.replace('</head>', [
    `<title>${escapeHtml(seo.title)}</title>`,
    ...tags,
    `<link rel="canonical" href="${seo.canonicalUrl}" />`,
    `<script id="${structuredDataId}" type="application/ld+json">${json}</script>`,
    '</head>',
  ].join('\n    '));
}

export function seoPages(): Plugin {
  return {
    name: 'slo-static-seo',
    transformIndexHtml(html, context) {
      return renderHead(html, context.path);
    },
    generateBundle: {
      order: 'post',
      handler(_options, bundle) {
        const home = bundle['index.html'];
        if (!home || home.type !== 'asset' || typeof home.source !== 'string') {
          this.error('Missing built home HTML for SEO route generation.');
        }
        // Real directory indexes avoid the GitHub Pages SPA 404 fallback.
        for (const route of [...Object.keys(routeSeo).filter((route) => route !== '/'), '/history']) {
          const fileName = `${route.slice(1)}/index.html`;
          const source = renderHead(home.source, route);
          const existing = bundle[fileName];
          if (existing?.type === 'asset') existing.source = source;
          else this.emitFile({ type: 'asset', fileName, source });
        }
      },
    },
  };
}
