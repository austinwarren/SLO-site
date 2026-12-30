import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { getRouteSeo, routeSeo, siteUrl, structuredDataId } from '../src/seo';

// Inspect the deployed artifacts, not just the metadata configuration.
const decodeHtml = (value: string) => value.replace(/&(amp|lt|gt|quot|#39);/g, (_, entity: string) => ({
  amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'",
})[entity]!);

function attributes(tag: string): Record<string, string> {
  return Object.fromEntries([...tag.matchAll(/([\w:-]+)="([^"]*)"/g)]
    .map((match) => [match[1], decodeHtml(match[2])]));
}

const titles = new Set<string>();
const descriptions = new Set<string>();
for (const route of [...Object.keys(routeSeo), '/history']) {
  const file = path.join('dist', route === '/' ? '' : route.slice(1), 'index.html');
  assert.ok(existsSync(file), `Missing GitHub Pages directory index: ${file}`);
  const html = readFileSync(file, 'utf8');
  const head = html.match(/<head>([\s\S]*?)<\/head>/)?.[1];
  assert.ok(head, `${file}: missing head`);
  const seo = getRouteSeo(route)!;
  const titleTags = [...head.matchAll(/<title>([^<]*)<\/title>/g)];
  assert.equal(titleTags.length, 1, `${file}: expected one static title`);
  assert.equal(decodeHtml(titleTags[0][1]), seo.title);
  const metaTags = [...head.matchAll(/<meta\b[^>]*>/g)].map((match) => attributes(match[0]));
  const meta = (key: string) => {
    const matches = metaTags.filter((tag) => tag.name === key || tag.property === key);
    assert.equal(matches.length, 1, `${file}: expected one ${key} meta tag`);
    return matches[0].content;
  };
  assert.equal(meta('description'), seo.description);
  assert.equal(meta('robots'), 'index, follow');
  assert.equal(meta('og:title'), seo.title);
  assert.equal(meta('twitter:title'), seo.title);
  assert.equal(meta('og:description'), seo.description);
  assert.equal(meta('twitter:description'), seo.description);
  assert.equal(meta('og:url'), seo.canonicalUrl);
  assert.equal(meta('twitter:card'), 'summary_large_image');
  assert.equal(meta('og:image'), meta('twitter:image'));
  assert.ok(existsSync(path.join('dist', decodeURIComponent(new URL(meta('og:image')).pathname))));
  assert.ok(meta('og:image:alt'));
  assert.equal(meta('og:image:alt'), meta('twitter:image:alt'));
  const canonicals = [...head.matchAll(/<link\b[^>]*>/g)]
    .map((match) => attributes(match[0])).filter((tag) => tag.rel === 'canonical');
  assert.equal(canonicals.length, 1, `${file}: expected one canonical`);
  assert.equal(canonicals[0].href, seo.canonicalUrl);
  const scripts = [...head.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)];
  const jsonLd = scripts.filter((match) => attributes(match[1]).type === 'application/ld+json');
  assert.equal(jsonLd.length, 1, `${file}: expected one structured data graph`);
  assert.equal(attributes(jsonLd[0][1]).id, structuredDataId);
  const schema = JSON.parse(jsonLd[0][2]);
  const band = schema['@graph'].find((item: Record<string, unknown>) => item['@type'] === 'MusicGroup');
  assert.equal(band['@id'], `${siteUrl}/#band`);
  assert.equal(band.url, `${siteUrl}/`);
  assert.ok(!band.address, 'Service area must not invent a physical office');
  const webPage = schema['@graph'].find((item: Record<string, unknown>) => item['@type'] === 'WebPage');
  assert.equal(webPage.url, seo.canonicalUrl);
  if (route === '/booking') {
    const service = schema['@graph'].find((item: Record<string, unknown>) => item['@type'] === 'Service');
    assert.equal(service.provider['@id'], band['@id']);
    assert.ok(service.areaServed.includes('Portland, Oregon'));
  }
  const assetPaths = [
    ...scripts.map((match) => attributes(match[1]).src).filter(Boolean),
    ...[...head.matchAll(/<link\b[^>]*>/g)].map((match) => attributes(match[0]))
      .filter((tag) => tag.rel === 'stylesheet' && tag.href.startsWith('/assets/')).map((tag) => tag.href),
  ];
  assert.ok(assetPaths.some((asset) => asset.endsWith('.js')), `${file}: app entry missing`);
  assert.ok(assetPaths.some((asset) => asset.endsWith('.css')), `${file}: stylesheet missing`);
  for (const asset of assetPaths) {
    assert.ok(existsSync(path.join('dist', asset)), `${file}: broken asset ${asset}`);
  }
  if (route !== '/history') {
    assert.ok(!titles.has(seo.title), `${file}: duplicate page title`);
    assert.ok(!descriptions.has(seo.description), `${file}: duplicate description`);
    titles.add(seo.title);
    descriptions.add(seo.description);
  }
  for (const variant of route === '/' ? ['/', '/index.html'] : [route, `${route}/`, `${route}/index.html`]) {
    assert.equal(getRouteSeo(variant)?.canonicalUrl, seo.canonicalUrl);
  }
}

const sitemap = readFileSync('dist/sitemap.xml', 'utf8');
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
const canonicalUrls = Object.keys(routeSeo).map((route) => getRouteSeo(route)!.canonicalUrl);
assert.deepEqual(urls.sort(), canonicalUrls.sort(), 'Sitemap must list each canonical page exactly once');
assert.ok(readFileSync('dist/robots.txt', 'utf8').includes(`Sitemap: ${siteUrl}/sitemap.xml`));
assert.equal(readFileSync('dist/CNAME', 'utf8').trim(), new URL(siteUrl).hostname);
console.log('SEO checks passed: 8 static pages, metadata, canonical aliases, JSON-LD, assets, sitemap and robots.');
