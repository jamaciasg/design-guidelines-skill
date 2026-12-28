#!/usr/bin/env node
/**
 * Source index and change detector for the design-guidelines skill.
 *
 * What it does:
 *   1. Fetches each source's public navigation index (sitemap, Markdown index, or crawl).
 *   2. Optionally fetches page text into .cache/<system>/ (gitignored) for maintainers.
 *   3. Writes compact page coverage metadata to sources/coverage/<system>.json.
 *   4. Produces .cache/change-report.md comparing against committed coverage.
 *
 * It never edits reference/*.md and never publishes fetched page text.
 * Usage: node scripts/sync-sources.mjs [--system <id>] [--index-only] [--text] [--check] [--limit <n>] [--concurrency <n>]
 */
import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CACHE_DIR = path.join(ROOT, '.cache');
const USER_AGENT = 'design-guidelines-skill-source-sync/1.0 (+https://github.com/; polite indexer)';
const APPLE_START = 'https://developer.apple.com/design/human-interface-guidelines';
const APPLE_BASE = `${APPLE_START}/`;
const APPLE_TOP = new Set(['getting-started', 'foundations', 'patterns', 'components', 'inputs', 'technologies']);

const opts = parseArgs(process.argv.slice(2));

async function main() {
  const manifest = await readManifest();
  const report = {
    generatedAt: new Date().toISOString(),
    mode: opts.check ? 'check' : 'update',
    systems: [],
  };

  const selected = manifest.sources.filter(
    (s) => s.access !== 'manual' && (!opts.system || s.id === opts.system),
  );
  if (selected.length === 0) {
    console.error(`No syncable source matched --system=${opts.system ?? ''}`);
    process.exit(1);
  }

  for (const source of selected) {
    const started = Date.now();
    const previous = await readJson(source.coverageFile, null);
    const fetcher = FETCHERS[source.access];
    if (!fetcher) {
      console.warn(`[skip] ${source.id}: no fetcher for access mode "${source.access}"`);
      continue;
    }
    console.log(`[sync] ${source.id}: starting (${opts.indexOnly ? 'index only' : 'index + text'})`);
    try {
      const result = await fetcher(source, previous);
      const coverage = buildCoverage(source, result, previous);
      preserveIndexOnlyMetadata(coverage, previous);
      const diff = diffCoverage(previous, coverage);
      const entry = { id: source.id, name: source.name, ...diff.summary, notes: result.notes ?? [], details: [] };
      diff.sections.forEach((section) => entry.details.push(section));
      report.systems.push(entry);

      if (!opts.check && coverage.pages.length > 0) {
        await writeFile(path.join(ROOT, source.coverageFile), `${JSON.stringify(coverage, null, 2)}\n`);
      }
      console.log(
        `[done] ${source.id}: ${coverage.pages.length} pages, ` +
          `${diff.summary.added} added, ${diff.summary.removed} removed, ${diff.summary.changed} changed ` +
          `(${((Date.now() - started) / 1000).toFixed(1)}s)`,
      );
    } catch (error) {
      console.error(`[error] ${source.id}: ${error.message}`);
      report.systems.push({ id: source.id, name: source.name, details: [], error: error.message });
      process.exitCode = 1;
    }
  }

  await mkdir(CACHE_DIR, { recursive: true });
  const reportPath = path.join(CACHE_DIR, 'change-report.md');
  await writeFile(reportPath, renderReport(report));
  console.log(`[report] ${path.relative(ROOT, reportPath)}`);
}

// ---------------------------------------------------------------------------
// System fetchers
// ---------------------------------------------------------------------------

async function fetchApple(source) {
  const rootMdUrl = `${APPLE_START}.md`;
  const seen = new Set([normalizeUrl(APPLE_START)]);
  const pages = [];
  const metaByUrl = new Map();
  const linksByUrl = new Map();
  let frontier = [APPLE_START];
  let fetched = 0;
  const maxPages = opts.limit > 0 ? opts.limit : Infinity;

  while (frontier.length > 0 && pages.length < maxPages) {
    const batch = frontier.splice(0, opts.concurrency);
    const results = await Promise.all(
      batch.map(async (pageUrl) => {
        const mdUrl = pageUrl === APPLE_START ? rootMdUrl : `${pageUrl}.md`;
        try {
          const { text: markdown } = await fetchText(mdUrl, { accept: 'text/markdown, text/plain, */*' });
          return { pageUrl, markdown, links: parseAppleLinks(markdown) };
        } catch (error) {
          console.warn(`[warn] apple-hig: ${pageUrl}: ${error.message}`);
          return { pageUrl, markdown: '', links: [] };
        }
      }),
    );

    for (const { pageUrl, markdown, links } of results) {
      if (!markdown) continue;
      const meta = parseFrontmatterComment(markdown);
      const slug = pageUrl === APPLE_START ? '' : pageUrl.slice(APPLE_BASE.length);
      const title = meta.title || titleFromMarkdown(markdown) || friendlyTitle(slug || 'Human Interface Guidelines');
      const role = meta.role || 'article';
      const kind = pageUrl === APPLE_START ? 'index' : role === 'article' ? 'article' : 'collection';
      metaByUrl.set(pageUrl, { role });
      linksByUrl.set(pageUrl, links);
      const page = {
        url: pageUrl,
        path: slug || '/',
        title,
        section: 'overview', // assigned from the official collection hierarchy below
        kind,
      };
      if (!opts.indexOnly) {
        const body = stripFrontmatterComment(markdown);
        page.hash = hashText(body);
        if (!opts.check) {
          await writeCache('apple-hig', slug || 'index', { url: pageUrl, title }, body);
        }
      }
      pages.push(page);
      fetched += 1;
      if (fetched % 25 === 0) console.log(`[apple-hig] ${fetched} pages fetched`);
      if (pages.length + frontier.length >= maxPages) continue;

      for (const link of links) {
        if (seen.has(link)) continue;
        seen.add(link);
        frontier.push(link);
      }
    }
  }

  // Assign sections by walking collection pages only. Article cross-links must not change a page's home section.
  const sectionByUrl = new Map([[APPLE_START, 'overview']]);
  for (const top of APPLE_TOP) sectionByUrl.set(`${APPLE_BASE}${top}`, top);
  for (const top of APPLE_TOP) {
    const topUrl = `${APPLE_BASE}${top}`;
    const stack = [...(linksByUrl.get(topUrl) ?? [])];
    while (stack.length > 0) {
      const url = stack.pop();
      if (sectionByUrl.has(url)) continue;
      sectionByUrl.set(url, top);
      const role = metaByUrl.get(url)?.role;
      if (role && role !== 'article') {
        for (const child of linksByUrl.get(url) ?? []) {
          if (!sectionByUrl.has(child)) stack.push(child);
        }
      }
    }
  }
  for (const page of pages) page.section = sectionByUrl.get(page.url) ?? 'overview';

  return { pages, notes: ['Apple HIG is fetched through its official Markdown representations. Sections follow the collection hierarchy.'] };
}

async function fetchMaterial(source) {
  const { text: sitemapXml } = await fetchText('https://m3.material.io/sitemap.xml');
  const sitemapEntries = parseSitemap(sitemapXml);
  const { text: homeHtml } = await fetchText('https://m3.material.io/');
  const mainMatch = homeHtml.match(/\/static\/angular\/main\.[a-f0-9]+\.js/);
  if (!mainMatch) throw new Error('Could not locate Material main JavaScript bundle');
  const { text: mainJs } = await fetchText(`https://m3.material.io${mainMatch[0]}`);
  const version = mainJs.match(/carbonVersion:"([^"]+)"/)?.[1];
  if (!version) throw new Error('Could not locate Material content version');
  const routes = extractMaterialRoutes(mainJs);

  const pages = sitemapEntries.map((entry) => {
    const url = normalizeUrl(entry.loc);
    const pathName = url.slice('https://m3.material.io'.length) || '/';
    const { section, kind } = classifyMaterialPath(pathName);
    return {
      url,
      path: pathName,
      title: friendlyMaterialTitle(pathName),
      section,
      kind,
      ...(entry.lastmod ? { lastmod: entry.lastmod.slice(0, 10) } : {}),
      ...(routes.has(pathName) ? { contentId: routes.get(pathName) } : {}),
    };
  });

  if (!opts.indexOnly) {
    const seenContentIds = new Set();
    const routeTargets = [];
    for (const [pathName, contentId] of routes.entries()) {
      const first = pathName.split('/').filter(Boolean)[0];
      if (!['components', 'foundations', 'styles'].includes(first)) continue;
      if (seenContentIds.has(contentId)) continue;
      seenContentIds.add(contentId);
      routeTargets.push({ pathName, contentId });
    }
    const limited = opts.limit > 0 ? routeTargets.slice(0, opts.limit) : routeTargets;
    let done = 0;
    await mapLimit(limited, opts.concurrency, async ({ pathName, contentId }) => {
      try {
        const dataUrl = `https://m3.material.io/_dsm/content/m3/${version}/${contentId}`;
        const { text: body } = await fetchText(dataUrl, { accept: 'application/json' });
        const json = JSON.parse(body);
        const text = extractMaterialText(json);
        if (text.trim().length > 20) {
          const page = pages.find((p) => p.url === `https://m3.material.io${pathName}`);
          if (page) {
            page.hash = hashText(text);
            page.title = titleFromMaterialJson(json, pathName);
          }
          if (!opts.check) {
            await writeCache(
              'material-3',
              pathName,
              { url: `https://m3.material.io${pathName}`, title: titleFromMaterialJson(json, pathName) },
              text,
            );
          }
        }
      } catch (error) {
        console.warn(`[warn] material-3: ${pathName}: ${error.message}`);
      }
      done += 1;
      if (done % 25 === 0) console.log(`[material-3] ${done}/${limited.length} pages fetched`);
    });
  }

  return {
    pages,
    version,
    notes: [`Material content version: ${version}.`, 'Documentation text is read from grouped page JSON; sitemap tab URLs may share one content file.'],
  };
}

async function fetchFluent(source) {
  const { text: indexXml } = await fetchText('https://fluent2.microsoft.design/sitemap-index.xml');
  const childMaps = [...indexXml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
  const entries = [];
  for (const child of childMaps) {
    const { text: xml } = await fetchText(child);
    entries.push(...parseSitemap(xml));
  }

  const pages = [];
  const seen = new Set();
  for (const entry of entries) {
    const url = normalizeUrl(entry.loc);
    if (seen.has(url)) continue;
    seen.add(url);
    const pathName = url.slice('https://fluent2.microsoft.design'.length) || '/';
    const { section, kind } = classifyFluentPath(pathName);
    pages.push({
      url,
      path: pathName,
      title: friendlyTitle(pathName === '/' ? 'Fluent 2 overview' : pathName),
      section,
      kind,
    });
  }

  if (!opts.indexOnly) {
    const targets = pages.filter((p) => p.kind !== 'helpdesk' && p.path !== '/');
    const limited = opts.limit > 0 ? targets.slice(0, opts.limit) : targets;
    let done = 0;
    await mapLimit(limited, opts.concurrency, async (page) => {
      try {
        const { text: html } = await fetchText(page.url);
        const main = extractFirstBlock(html, 'main') || html;
        const text = htmlToText(main);
        if (text.trim().length > 20) {
          page.hash = hashText(text);
          page.title = extractHtmlTitle(html) || page.title;
          if (!opts.check) {
            await writeCache('fluent-2', page.path, { url: page.url, title: page.title }, text);
          }
        }
      } catch (error) {
        console.warn(`[warn] fluent-2: ${page.url}: ${error.message}`);
      }
      done += 1;
      if (done % 25 === 0) console.log(`[fluent-2] ${done}/${limited.length} pages fetched`);
    });
  }
  return { pages, notes: ['Fluent 2 pages are read from the official public sitemap.'] };
}

async function fetchCarbon(source) {
  const { text: indexXml } = await fetchText('https://carbondesignsystem.com/sitemap.xml');
  const childMaps = [...indexXml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
  const entries = [];
  for (const child of childMaps) {
    try {
      const { text: xml } = await fetchText(child);
      entries.push(...parseSitemap(xml));
    } catch (error) {
      console.warn(`[warn] carbon: ${child}: ${error.message}`);
    }
  }

  const pages = [];
  const seen = new Set();
  for (const entry of entries) {
    const url = normalizeUrl(entry.loc);
    if (seen.has(url)) continue;
    seen.add(url);
    const pathName = url.slice('https://www.carbondesignsystem.com'.length) || '/';
    const { section, kind } = classifyCarbonPath(pathName);
    pages.push({
      url,
      path: pathName,
      title: friendlyTitle(pathName === '/' ? 'Carbon overview' : pathName),
      section,
      kind,
      ...(entry.lastmod ? { lastmod: entry.lastmod.slice(0, 10) } : {}),
    });
  }

  if (!opts.indexOnly) {
    const targets = pages.filter(
      (p) => p.section === 'foundations' || p.section === 'components' || p.section === 'data-visualization' || p.section === 'experiences',
    );
    const limited = opts.limit > 0 ? targets.slice(0, opts.limit) : targets;
    let done = 0;
    await mapLimit(limited, opts.concurrency, async (page) => {
      try {
        const { text: html } = await fetchText(page.url);
        const block = extractFirstBlock(html, 'article') || extractFirstBlock(html, 'main') || html;
        const text = htmlToText(block);
        if (text.trim().length > 20) {
          page.hash = hashText(text);
          page.title = extractHtmlTitle(html) || page.title;
          if (!opts.check) {
            await writeCache('carbon', page.path, { url: page.url, title: page.title }, text);
          }
        }
      } catch (error) {
        console.warn(`[warn] carbon: ${page.url}: ${error.message}`);
      }
      done += 1;
      if (done % 25 === 0) console.log(`[carbon] ${done}/${limited.length} pages fetched`);
    });
  }
  return { pages, notes: ['Carbon pages are indexed from the official sitemap set.'] };
}

async function fetchAtlassian(source) {
  const origin = 'https://atlassian.design';
  const isAllowed = isAllowedAtlassianPath;
  const queue = [origin + '/'];
  const seen = new Set(queue);
  const pages = [];
  const maxPages = opts.limit > 0 ? opts.limit : Infinity;
  let processed = 0;

  while (queue.length > 0 && pages.length < maxPages) {
    const batch = queue.splice(0, opts.concurrency);
    const results = await Promise.all(
      batch.map(async (url) => {
        try {
          const { text: html, url: finalUrl } = await fetchText(url);
          return { url, html, finalUrl };
        } catch (error) {
          console.warn(`[warn] atlassian: ${url}: ${error.message}`);
          return { url, html: '', finalUrl: url };
        }
      }),
    );

    for (const { url, html } of results) {
      if (!html) continue;
      const redirect = html.match(/window\.location\.href=["']([^"']+)["']/)?.[1];
      if (redirect) {
        const target = normalizeUrl(new URL(redirect, origin).href);
        if (isAllowed(new URL(target).pathname) && !seen.has(target)) {
          seen.add(target);
          queue.push(target);
        }
        continue;
      }
      const pathName = new URL(url).pathname;
      const { section, kind } = classifyAtlassianPath(pathName);
      const title = extractHtmlTitle(html) || friendlyTitle(pathName);
      const page = { url, path: pathName, title, section, kind };
      if (!opts.indexOnly) {
        const h1At = html.search(/<h1[\s>]/i);
        const footerAt = html.search(/<footer[\s>]/i);
        const content = h1At >= 0 ? html.slice(h1At, footerAt > h1At ? footerAt : undefined) : html;
        const text = htmlToText(content);
        if (text.trim().length > 20) {
          page.hash = hashText(text);
          if (!opts.check) {
            await writeCache('atlassian', pathName, { url, title }, text);
          }
        }
      }
      pages.push(page);
      processed += 1;
      if (processed % 25 === 0) console.log(`[atlassian] ${processed} pages crawled`);

      for (const link of extractInternalLinks(html, url, origin)) {
        const key = normalizeUrl(link);
        const linkPath = new URL(key).pathname;
        if (!isAllowed(linkPath) || seen.has(key)) continue;
        seen.add(key);
        queue.push(key);
      }
    }
  }
  return { pages, notes: ['Atlassian pages are discovered by crawling official navigation links. License terms restrict reuse; reference-only.'] };
}

const FETCHERS = {
  'apple-markdown': fetchApple,
  'material-sitemap-json': fetchMaterial,
  'fluent-sitemap-html': fetchFluent,
  'carbon-sitemaps-html': fetchCarbon,
  'atlassian-crawl-html': fetchAtlassian,
};

// ---------------------------------------------------------------------------
// Coverage and reporting
// ---------------------------------------------------------------------------

function buildCoverage(source, result, previous) {
  const bySection = {};
  const byKind = {};
  const pages = [...result.pages].sort((a, b) => a.url.localeCompare(b.url));
  for (const page of pages) {
    bySection[page.section] = (bySection[page.section] || 0) + 1;
    byKind[page.kind] = (byKind[page.kind] || 0) + 1;
  }
  return {
    schemaVersion: 1,
    system: source.id,
    name: source.name,
    entryUrl: source.entryUrl,
    fetchedAt: new Date().toISOString().slice(0, 10),
    ...(previous?.fetchedAt ? { firstIndexedAt: previous.firstIndexedAt || previous.fetchedAt } : {}),
    ...(result.version ? { sourceVersion: result.version } : {}),
    totalPages: pages.length,
    bySection: sortObject(bySection),
    byKind: sortObject(byKind),
    notes: result.notes ?? [],
    pages,
  };
}

function preserveIndexOnlyMetadata(coverage, previous) {
  // In index-only mode pages are not fetched, so generated fallback titles are not real drift.
  // Keep known metadata/hashes for existing URLs and only surface added/removed URLs.
  if (!opts.indexOnly || !previous?.pages) return;
  const oldByUrl = new Map(previous.pages.map((p) => [p.url, p]));
  for (const page of coverage.pages) {
    const old = oldByUrl.get(page.url);
    if (!old) continue;
    page.title = old.title;
    page.section = old.section;
    page.kind = old.kind;
    if (old.hash) page.hash = old.hash;
    if (old.lastmod) page.lastmod = old.lastmod;
    if (old.contentId) page.contentId = old.contentId;
  }
}

function diffCoverage(previous, current) {
  const prevPages = previous?.pages ?? [];
  const prevByUrl = new Map(prevPages.map((p) => [p.url, p]));
  const currentByUrl = new Map(current.pages.map((p) => [p.url, p]));
  const added = current.pages.filter((p) => !prevByUrl.has(p.url));
  const removed = prevPages.filter((p) => !currentByUrl.has(p.url));
  const changed = current.pages.filter((p) => {
    const old = prevByUrl.get(p.url);
    if (!old) return false;
    const hashChanged = Boolean(old.hash && p.hash && old.hash !== p.hash);
    const metaChanged = old.section !== p.section || old.kind !== p.kind || old.title !== p.title;
    return hashChanged || metaChanged;
  });
  const summary = {
    total: current.pages.length,
    added: added.length,
    removed: removed.length,
    changed: changed.length,
    previousTotal: previous?.totalPages ?? null,
  };
  const sections = [];
  if (!previous) {
    sections.push('Initial index created.');
  } else {
    if (added.length) sections.push(`Added (${added.length}): ${listSample(added.map((p) => p.url))}`);
    if (removed.length) sections.push(`Removed (${removed.length}): ${listSample(removed.map((p) => p.url))}`);
    if (changed.length) sections.push(`Changed content (${changed.length}): ${listSample(changed.map((p) => p.url))}`);
    if (!added.length && !removed.length && !changed.length) sections.push('No indexed changes detected.');
  }
  return { summary, sections };
}

function renderReport(data) {
  const lines = [
    '# Source change report',
    '',
    `- Generated: ${data.generatedAt}`,
    `- Mode: ${data.mode}`,
    '- Raw page text is not stored in this report or in tracked coverage files.',
    '',
  ];
  for (const system of data.systems) {
    lines.push(`## ${system.name} (\`${system.id}\`)`, '');
    if (system.error) {
      lines.push(`- **ERROR:** ${system.error}`, '');
      continue;
    }
    lines.push(
      `- Pages: ${system.total}${system.previousTotal ? ` (was ${system.previousTotal})` : ''}`,
      `- Added: ${system.added} · Removed: ${system.removed} · Changed content: ${system.changed}`,
    );
    for (const note of system.notes ?? []) lines.push(`- Note: ${note}`);
    for (const detail of system.details ?? []) lines.push(`- ${detail}`);
    lines.push('');
  }
  return `${lines.join('\n')}\n`;
}

// ---------------------------------------------------------------------------
// Parsing helpers: sitemaps, Material data, Apple Markdown
// ---------------------------------------------------------------------------

function parseSitemap(xml) {
  const entries = [];
  for (const match of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    const block = match[1];
    const loc = block.match(/<loc>([\s\S]*?)<\/loc>/)?.[1];
    if (!loc) continue;
    let lastmod = block.match(/<lastmod>([\s\S]*?)<\/lastmod>/)?.[1]?.trim() ?? null;
    // Material and Carbon sitemaps include image <loc> tags; only the first <loc> is the page URL.
    entries.push({ loc: decodeXml(loc.trim()), lastmod });
  }
  return entries;
}

function extractMaterialRoutes(js) {
  const routes = new Map();
  const marker = 'exportedCarbonFileId';
  for (const match of js.matchAll(/JSON\.parse\('((?:\\.|[^'])*)'\)/g)) {
    const raw = match[1];
    if (!raw.includes(marker)) continue;
    let parsed;
    try {
      parsed = JSON.parse(decodeJsSingleQuoted(raw));
    } catch {
      continue;
    }
    collectRoutes(parsed, routes);
  }
  return routes;
}

function collectRoutes(value, routes) {
  if (Array.isArray(value)) {
    for (const item of value) collectRoutes(item, routes);
    return;
  }
  if (!value || typeof value !== 'object') return;
  if (typeof value.exportedCarbonFileId === 'string' && typeof value.slug === 'string') {
    const pathName = value.slug === '' ? '/' : `/${value.slug.replace(/^\/+|\/+$/g, '')}`;
    routes.set(pathName, value.exportedCarbonFileId);
    for (const alternate of Array.isArray(value.alternateSlugs) ? value.alternateSlugs : []) {
      if (typeof alternate === 'string' && alternate.startsWith('m3/pages/')) continue;
      if (typeof alternate !== 'string') continue;
      const altPath = alternate.startsWith('/') ? alternate : `/${alternate}`;
      if (!routes.has(altPath)) routes.set(altPath, value.exportedCarbonFileId);
    }
  }
  for (const child of Object.values(value)) collectRoutes(child, routes);
}

function decodeJsSingleQuoted(raw) {
  return raw.replace(/\\(u[0-9a-fA-F]{4}|x[0-9a-fA-F]{2}|[\s\S])/g, (_, esc) => {
    if (esc[0] === 'u' || esc[0] === 'x') return String.fromCharCode(parseInt(esc.slice(1), 16));
    return { n: '\n', r: '\r', t: '\t', b: '\b', f: '\f', v: '\v', '0': '\0' }[esc] ?? esc;
  });
}

function extractMaterialText(json) {
  const parts = [];
  if (json.headerTitle && json.headerTitle !== json.title) parts.push(`# ${json.headerTitle}`);
  else if (json.title) parts.push(`# ${json.title}`);
  if (json.description) parts.push(json.description);
  const blocks = [];
  const walk = (node) => {
    if (!node) return;
    if (Array.isArray(node)) {
      for (const child of node) walk(child);
      return;
    }
    if (typeof node !== 'object') return;
    if (typeof node.htmlValue === 'string' && node.htmlValue.trim()) blocks.push(node.htmlValue);
    if (typeof node.name === 'string' && node.name.trim() && Array.isArray(node.contentBlocks)) {
      blocks.push(`## ${node.name.trim()}`);
    }
    if (typeof node.title === 'string' && node.title.trim() && Array.isArray(node.contentChunks)) {
      blocks.push(`### ${node.title.trim()}`);
    }
    for (const value of Object.values(node)) {
      if (value && typeof value === 'object') walk(value);
    }
  };
  walk(json.sections ?? []);
  for (const block of blocks) parts.push(htmlToText(block));
  return normalizeText(parts.join('\n\n'));
}

function titleFromMaterialJson(json, pathName) {
  const base = friendlyMaterialTitle(pathName);
  const header = (json.headerTitle || json.title || '').trim();
  if (!header) return base;
  if (/^(overview|specs|guidelines|accessibility|resources|anatomy|usage)$/i.test(header)) {
    return `${base} — ${header}`;
  }
  return base.includes(header) ? base : `${base} — ${header}`;
}

function parseAppleLinks(markdown) {
  const links = [];
  const re = /\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;
  for (const match of markdown.matchAll(re)) {
    let href = match[1].replace(/&amp;/g, '&');
    const lower = href.toLowerCase();
    if (lower.startsWith('/design/human-interface-guidelines/')) {
      href = `https://developer.apple.com${href}`;
    } else if (lower.startsWith('https://developer.apple.com/design/human-interface-guidelines/')) {
      // absolute HIG link
    } else {
      continue;
    }
    href = href.split('#')[0].split('?')[0].replace(/\.md$/i, '').replace(/\/+$/, '').toLowerCase();
    if (!href.startsWith(APPLE_BASE) || href === APPLE_START) continue;
    links.push(normalizeUrl(href));
  }
  return [...new Set(links)];
}

function parseFrontmatterComment(markdown) {
  const match = markdown.match(/^<!--\s*([\s\S]*?)-->/);
  if (!match) return {};
  try {
    return JSON.parse(match[1]);
  } catch {
    return {};
  }
}

function stripFrontmatterComment(markdown) {
  return markdown.replace(/^<!--\s*[\s\S]*?-->\s*/, '');
}

function titleFromMarkdown(markdown) {
  return markdown.match(/^#\s+(.+)$/m)?.[1]?.trim() ?? null;
}

// ---------------------------------------------------------------------------
// Parsing helpers: HTML and classification
// ---------------------------------------------------------------------------

function htmlToText(html) {
  if (!html) return '';
  let out = html
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<(script|style|noscript|svg|template|iframe|canvas|nav|form)\b[\s\S]*?<\/\1>/gi, ' ');
  out = out.replace(/<h([1-6])\b[^>]*>/gi, (_, n) => `\n\n${'#'.repeat(Number(n))} `);
  out = out.replace(/<\/h[1-6]>/gi, '\n\n');
  out = out.replace(/<li\b[^>]*>/gi, '\n- ');
  out = out.replace(/<\/(p|div|section|article|li|tr|ul|ol|table|figure|figcaption|blockquote|pre)>/gi, '\n');
  out = out.replace(/<(br|hr)\b[^>]*>/gi, '\n');
  out = out.replace(/<t[dh]\b[^>]*>/gi, ' ');
  out = out.replace(/<[^>]+>/g, '');
  out = decodeEntities(out);
  return normalizeText(out);
}

function normalizeText(text) {
  return text
    .replace(/\r/g, '')
    .split('\n')
    .map((line) => line.replace(/[ \t\f\v]+/g, ' ').trim())
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function extractFirstBlock(html, tag) {
  const re = new RegExp(`<${tag}\\b[^>]*>[\\s\\S]*?<\\/${tag}>`, 'i');
  return html.match(re)?.[0] ?? null;
}

function extractHtmlTitle(html) {
  const h1 = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i);
  const raw = h1?.[1] ?? html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? '';
  const text = decodeEntities(raw.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
  if (!text) return null;
  return text
    .replace(/\s*[|·-]\s*(Human Interface Guidelines|Material Design.*|Fluent 2.*|Carbon Design System|Atlassian Design.*)$/i, '')
    .trim();
}

function extractInternalLinks(html, baseUrl, origin) {
  const links = new Set();
  const re = /href="([^"#]+)(?:#[^"]*)?"/g;
  for (const match of html.matchAll(re)) {
    const raw = decodeEntities(match[1]);
    if (/^(mailto:|tel:|javascript:)/i.test(raw)) continue;
    let resolved;
    try {
      resolved = new URL(raw, baseUrl);
    } catch {
      continue;
    }
    if (resolved.origin !== origin) continue;
    const pathName = resolved.pathname.replace(/\/+$/, '') || '/';
    if (/\.[a-z0-9]{2,5}$/i.test(pathName)) continue;
    links.add(`${origin}${pathName}`);
  }
  return [...links];
}

function classifyMaterialPath(pathName) {
  if (pathName === '/') return { section: 'overview', kind: 'index' };
  const segments = pathName.split('/').filter(Boolean);
  const first = segments[0];
  if (first === 'blog') return { section: 'blog', kind: 'blog' };
  if (first === 'components') return { section: 'components', kind: 'doc' };
  if (first === 'foundations') return { section: 'foundations', kind: 'doc' };
  if (first === 'styles') return { section: 'styles', kind: 'doc' };
  if (first === 'develop') return { section: 'develop', kind: 'doc' };
  return { section: 'articles', kind: 'article' };
}

function friendlyMaterialTitle(pathName) {
  if (pathName === '/') return 'Material Design 3 overview';
  const segments = pathName.split('/').filter(Boolean);
  if (segments[0] === 'blog') return friendlyTitle(segments.join(' '));
  if (['components', 'foundations', 'styles', 'develop'].includes(segments[0])) {
    if (segments[0] === 'components' && segments.length >= 3) {
      return `${friendlyTitle(segments[1])} — ${friendlyTitle(segments.slice(2).join(' '))}`;
    }
    if (segments[0] === 'foundations' && segments.length >= 4) {
      return `${friendlyTitle(segments[2])} — ${friendlyTitle(segments.slice(3).join(' '))}`;
    }
    if (segments[0] === 'styles' && segments.length >= 3) {
      return `${friendlyTitle(segments[1])} — ${friendlyTitle(segments.slice(2).join(' '))}`;
    }
    return friendlyTitle(segments.slice(1).join(' '));
  }
  return friendlyTitle(segments.join(' '));
}

function classifyFluentPath(pathName) {
  if (pathName === '/') return { section: 'overview', kind: 'index' };
  const first = pathName.split('/').filter(Boolean)[0];
  if (first === 'components') return { section: 'components', kind: 'component' };
  if (first === 'content-engineering') return { section: 'content-engineering', kind: 'doc' };
  if (first === 'get-started') return { section: 'getting-started', kind: 'doc' };
  if (first === 'fluent-helpdesk') return { section: 'helpdesk', kind: 'helpdesk' };
  return { section: 'foundations', kind: 'doc' };
}

function classifyCarbonPath(pathName) {
  const segments = pathName.split('/').filter(Boolean);
  if (segments.length === 0) return { section: 'overview', kind: 'index' };
  if (segments[0] === 'building-blocks') {
    const group = segments[1] || 'building-blocks';
    const map = {
      foundations: 'foundations',
      core: 'components',
      'data-visualization': 'data-visualization',
    };
    return { section: map[group] || group, kind: group === 'core' ? 'component' : 'doc' };
  }
  if (segments[0] === 'building-experiences') return { section: 'experiences', kind: 'pattern' };
  if (segments[0] === 'getting-started') return { section: 'getting-started', kind: 'guide' };
  if (segments[0] === 'articles') return { section: 'articles', kind: 'article' };
  if (segments[0] === 'tutorials') return { section: 'tutorials', kind: 'tutorial' };
  if (segments[0] === 'support') return { section: 'support', kind: 'support' };
  return { section: segments[0] || 'other', kind: 'other' };
}

function isAllowedAtlassianPath(pathName) {
  if (pathName === '/') return true;
  if (/[()]/.test(pathName)) return false;
  const segments = pathName.split('/').filter(Boolean);
  const [first, second, third] = segments;
  if (first === 'foundations') return segments.length <= 3;
  if (first === 'get-started') return segments.length <= 3;
  if (first === 'rovo-ui') return segments.length <= 2;
  if (first === 'components') {
    const docTabs = new Set(['usage', 'examples', 'accessibility', 'code', 'changelog', 'content', 'specs', 'migration']);
    if (segments.length === 2) return true;
    if (second === 'primitives') {
      return segments.length === 3 || (segments.length === 4 && docTabs.has(third));
    }
    if (segments.length === 3) return docTabs.has(third) || !['packages', 'src'].includes(third);
    return false;
  }
  if (['amp', 'design-system', 'tools', 'release-phases'].includes(first)) return segments.length === 1;
  return false;
}

function classifyAtlassianPath(pathName) {
  const segments = pathName.split('/').filter(Boolean);
  if (segments.length === 0) return { section: 'overview', kind: 'index' };
  const first = segments[0];
  if (first === 'components') return { section: 'components', kind: 'component' };
  if (first === 'foundations') return { section: 'foundations', kind: 'doc' };
  if (first === 'rovo-ui') return { section: 'rovo-ui', kind: 'doc' };
  if (first === 'get-started') return { section: 'getting-started', kind: 'doc' };
  return { section: first, kind: 'doc' };
}

// ---------------------------------------------------------------------------
// Generic utilities
// ---------------------------------------------------------------------------

async function fetchText(url, { accept = 'text/html, application/xhtml+xml, */*', retries = 2 } = {}) {
  let lastError;
  for (let attempt = 0; attempt <= retries; attempt += 1) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 30000);
    try {
      const response = await fetch(url, {
        redirect: 'follow',
        signal: controller.signal,
        headers: {
          'user-agent': USER_AGENT,
          accept,
        },
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return { text: await response.text(), url: response.url, status: response.status };
    } catch (error) {
      lastError = error;
      if (attempt < retries) await sleep(600 * (attempt + 1) ** 2);
    } finally {
      clearTimeout(timer);
    }
  }
  throw lastError;
}

async function mapLimit(items, limit, worker) {
  let index = 0;
  const runners = Array.from({ length: Math.max(1, Math.min(limit, items.length)) }, async () => {
    while (index < items.length) {
      const current = items[index];
      index += 1;
      await worker(current);
    }
  });
  await Promise.all(runners);
}

async function writeCache(system, pathKey, meta, text) {
  const safe = (pathKey || 'index')
    .replace(/^\/+/, '')
    .replace(/[^a-zA-Z0-9/_-]+/g, '-')
    .replace(/\/+/g, '__')
    .slice(0, 160) || 'index';
  const file = path.join(CACHE_DIR, system, `${safe}.md`);
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(
    file,
    `---\nurl: ${meta.url}\ntitle: ${JSON.stringify(meta.title || '')}\n---\n\n${text}\n`,
  );
}

async function readJson(relativePath, fallback) {
  if (!relativePath) return fallback;
  try {
    return JSON.parse(await readFile(path.join(ROOT, relativePath), 'utf8'));
  } catch {
    return fallback;
  }
}

async function readManifest() {
  const raw = await readFile(path.join(ROOT, 'sources/manifest.json'), 'utf8');
  return JSON.parse(raw);
}

function parseArgs(argv) {
  const parsed = { check: false, indexOnly: false, system: null, limit: 0, concurrency: 5 };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--check') parsed.check = true;
    else if (arg === '--index-only') parsed.indexOnly = true;
    else if (arg === '--help' || arg === '-h') {
      console.log('Usage: node scripts/sync-sources.mjs [--system <id>] [--index-only] [--check] [--limit <n>] [--concurrency <n>]');
      process.exit(0);
    } else if (arg.startsWith('--system=')) parsed.system = arg.slice('--system='.length);
    else if (arg === '--system') parsed.system = argv[++i];
    else if (arg.startsWith('--limit=')) parsed.limit = Number(arg.slice('--limit='.length)) || 0;
    else if (arg === '--limit') parsed.limit = Number(argv[++i]) || 0;
    else if (arg.startsWith('--concurrency=')) parsed.concurrency = Math.max(1, Number(arg.slice('--concurrency='.length)) || 5);
    else if (arg === '--concurrency') parsed.concurrency = Math.max(1, Number(argv[++i]) || 5);
    else throw new Error(`Unknown argument: ${arg}`);
  }
  return parsed;
}

function normalizeUrl(raw) {
  const url = new URL(raw);
  url.hash = '';
  url.search = '';
  let pathName = url.pathname.replace(/\/+$/, '') || '/';
  url.pathname = pathName;
  return url.href;
}

function friendlyTitle(raw) {
  const cleaned = decodeURIComponent(raw)
    .replace(/^\/+/, '')
    .replace(/\.[a-z0-9]+$/i, '')
    .replace(/[-_/]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (!cleaned) return 'Overview';
  return cleaned
    .split(' ')
    .map((word) => (word.length <= 3 && /^(and|for|the|of|to|in|on|with|vs)$/i.test(word) ? word.toLowerCase() : word[0].toUpperCase() + word.slice(1)))
    .join(' ');
}

function decodeXml(value) {
  return value.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'");
}

const NAMED_ENTITIES = {
  amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', ndash: '–', mdash: '—', hellip: '…',
  lsquo: '‘', rsquo: '’', ldquo: '“', rdquo: '”', copy: '©', reg: '®', trade: '™', times: '×', middot: '·', bull: '•',
};

function decodeEntities(value) {
  return value
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number(dec)))
    .replace(/&([a-z]+);/gi, (entity, name) => NAMED_ENTITIES[name.toLowerCase()] ?? entity);
}

function hashText(text) {
  return createHash('sha256').update(text.replace(/\s+/g, ' ').trim()).digest('hex').slice(0, 16);
}

function sortObject(object) {
  return Object.fromEntries(Object.entries(object).sort(([a], [b]) => a.localeCompare(b)));
}

function listSample(items, max = 8) {
  const sample = items.slice(0, max).join(', ');
  return items.length > max ? `${sample}, … (+${items.length - max} more)` : sample;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

await main();
