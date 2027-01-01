import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {execFileSync} from 'node:child_process';

const root = process.cwd();
const results = [];

function check(id, name, fn) {
  try {
    const detail = fn();
    results.push({id, name, status: 'PASS', detail: detail || ''});
  } catch (err) {
    results.push({id, name, status: 'FAIL', detail: err instanceof Error ? err.message : String(err)});
  }
}

function readText(rel) {
  return fs.readFileSync(path.join(root, rel), 'utf8');
}

function loadAppContext() {
  const dataCode = readText('script/data.js');
  const appCode = readText('script/app.js');
  const noop = () => {};
  const fakeEl = () => ({
    innerHTML: '',
    textContent: '',
    value: '',
    hidden: false,
    className: '',
    style: {setProperty: noop, transform: ''},
    classList: {add: noop, remove: noop, toggle: noop, contains: () => false},
    setAttribute: noop,
    getAttribute: () => null,
    addEventListener: noop,
    removeEventListener: noop,
    querySelector: () => null,
    querySelectorAll: () => [],
    closest: () => null,
    getBoundingClientRect: () => ({top: 0, bottom: 0, left: 0, right: 0, width: 0, height: 0}),
  });
  const ctx = {
    console: {error: noop, warn: noop, log: noop},
    window: null,
    document: {
      documentElement: {setAttribute: noop, style: {setProperty: noop}},
      body: {classList: {add: noop, remove: noop, toggle: noop}, style: {}},
      title: '',
      readyState: 'loading',
      getElementById: () => null,
      querySelector: () => null,
      querySelectorAll: () => [],
      addEventListener: noop,
      createElement: fakeEl,
    },
    location: {hash: '#home', href: 'https://salesforcerevamp.github.io/'},
    history: {replaceState: noop, pushState: noop},
    localStorage: {getItem: () => null, setItem: noop, removeItem: noop},
    navigator: {clipboard: {writeText: async () => {}}},
    matchMedia: () => ({matches: false, addEventListener: noop}),
    requestAnimationFrame: () => 0,
    cancelAnimationFrame: noop,
    setTimeout: () => 0,
    clearTimeout: noop,
    IntersectionObserver: class { observe() {} disconnect() {} },
    Element: class {},
    addEventListener: noop,
    removeEventListener: noop,
    URL,
    URLSearchParams,
  };
  ctx.window = ctx;
  ctx.globalThis = ctx;
  vm.createContext(ctx);
  vm.runInContext(dataCode, ctx, {filename: 'script/data.js'});
  vm.runInContext(appCode, ctx, {filename: 'script/app.js'});
  return ctx;
}

// QA-01: Folder organization & unused file cleanup
check('QA-01', 'Folder structure & cleanup', () => {
  for (const req of ['index.html', 'script/data.js', 'script/app.js', 'stylesheet/styles.css', 'images', 'public/robots.txt', 'public/sitemap.xml', 'public/site.webmanifest']) {
    assert.ok(fs.existsSync(path.join(root, req)), `Missing required path: ${req}`);
  }
  for (const removed of ['src', 'css', 'js', 'public/assets', 'app.js', 'data.js', 'styles.css']) {
    assert.ok(!fs.existsSync(path.join(root, removed)), `Unwanted path still present: ${removed}`);
  }
  return 'script/, stylesheet/, images/ cleanly organized; unused files removed';
});

// QA-02: JS syntax check
check('QA-02', 'JavaScript syntax check', () => {
  execFileSync(process.execPath, ['--check', 'script/data.js']);
  execFileSync(process.execPath, ['--check', 'script/app.js']);
  return 'node --check passed on script/data.js and script/app.js';
});

// QA-03: Zero broken local references or leftover assets/ paths
check('QA-03', 'Local asset & script references', () => {
  const html = readText('index.html');
  const dataJs = readText('script/data.js');
  const appJs = readText('script/app.js');
  const manifest = readText('public/site.webmanifest');
  assert.ok(!html.includes('./assets/') && !html.includes('/assets/'), 'Leftover assets/ ref in index.html');
  assert.ok(!dataJs.includes('./assets/') && !dataJs.includes('/assets/'), 'Leftover assets/ ref in script/data.js');
  assert.ok(!manifest.includes('/assets/') && !manifest.includes('./assets/'), 'Leftover assets/ ref in site.webmanifest');

  const refs = new Set();
  for (const m of html.matchAll(/(?:src|href)="(\.\/[^"]+)"/g)) refs.add(m[1]);
  for (const m of dataJs.matchAll(/'(\.\/images\/[^']+)'/g)) refs.add(m[1]);
  for (const m of manifest.matchAll(/"(\.\/images\/[^"]+)"/g)) refs.add(m[1]);
  assert.ok(refs.size >= 30, `Expected >= 30 local refs, got ${refs.size}`);
  for (const ref of refs) {
    const rel = ref.replace(/^\.\//, '');
    const direct = path.join(root, rel);
    const inPublic = path.join(root, 'public', rel);
    assert.ok(fs.existsSync(direct) || fs.existsSync(inPublic), `Broken local reference: ${ref}`);
  }
  assert.ok(!appJs.includes('./data.js'), 'Stale ./data.js reference in script/app.js');
  return `${refs.size} local references verified on disk`;
});

// QA-04: Clean dist/ build output
check('QA-04', 'Standalone dist/ bundle check', () => {
  const distDir = path.join(root, 'dist');
  assert.ok(fs.existsSync(distDir), 'dist/ missing');
  assert.ok(!fs.existsSync(path.join(distDir, 'assets')), 'Stale dist/assets/ directory found');
  for (const req of ['index.html', 'script/data.js', 'script/app.js', 'stylesheet/styles.css', 'images/aistudio', 'images/features', 'images/noto', 'images/cws', 'robots.txt', 'sitemap.xml', 'site.webmanifest']) {
    assert.ok(fs.existsSync(path.join(distDir, req)), `Missing in dist/: ${req}`);
  }
  return 'dist/ contains pure standalone files with zero leftover assets/';
});

const ctx = loadAppContext();
const DATA = ctx.SF_REVAMP_DATA;
const UTILS = ctx.SF_REVAMP_UTILS;

// QA-05: Data completeness & approved copy
check('QA-05', 'Data integrity & copy accuracy', () => {
  assert.equal(DATA.ALL_FEATURES.length, 24, `Expected 24 features, got ${DATA.ALL_FEATURES.length}`);
  const totalTools = DATA.CWS_TOOLKIT_GROUPS.reduce((sum, g) => sum + g.items.length, 0);
  assert.equal(totalTools, 35, `Expected 35 tools, got ${totalTools}`);
  assert.equal(DATA.CWS_DETAILS.rating, '5');
  assert.equal(DATA.CWS_DETAILS.storeUsers, '6K');
  assert.equal(DATA.CWS_DETAILS.size, '389 KiB');
  const html = readText('index.html');
  const dataJs = readText('script/data.js');
  const appJs = readText('script/app.js');
  for (const [label, text] of [['index.html', html], ['data.js', dataJs], ['app.js', appJs]]) {
    assert.ok(!/24\s+screenshots?/i.test(text), `Found "24 screenshots" in ${label}`);
  }
  return '24 features, 35 tools, 5 rating, 6K users, 389 KiB';
});

// QA-06: Security & XSS unit tests
check('QA-06', 'Security & XSS sanitization', () => {
  assert.equal(UTILS.escapeHtml('<script>"\'&</script>'), '&lt;script&gt;&quot;&#39;&amp;&lt;/script&gt;');
  assert.equal(UTILS.safeHref('javascript:alert(1)'), '#');
  assert.equal(UTILS.safeHref('data:text/html,<script>alert(1)</script>'), '#');
  assert.equal(UTILS.safeHref('//evil.example/x'), '#');
  assert.equal(UTILS.safeHref('.//evil.example/x'), '#');
  assert.equal(UTILS.safeHref('https://user:pass@evil.example'), '#');
  assert.equal(UTILS.safeHref('./images/features/ClearCache.png'), './images/features/ClearCache.png');
  assert.equal(UTILS.isSafeHttpUrl('https://salesforcerevamp.github.io/'), true);
  assert.equal(UTILS.isSafeHttpUrl('http://localhost:3000'), true);
  assert.equal(UTILS.isSafeHttpUrl('javascript:void(0)'), false);
  const mailto = UTILS.buildSafeMailto('test@example.com', 'Hi\r\nBcc:evil@x.com', 'Hello World');
  assert.ok(mailto.startsWith('mailto:test@example.com?subject='), 'Invalid mailto prefix');
  assert.ok(!mailto.includes('\r') && !mailto.includes('\n'), 'CRLF leaked into mailto');
  assert.ok(!mailto.includes('+'), 'Unencoded + space leaked into mailto');
  assert.ok(mailto.includes('Hello%20World'), 'Expected %20 space encoding in mailto body');
  return 'All XSS, URL, relative path, and mailto injection guards passed';
});

// QA-07: Search & filter logic tests
check('QA-07', 'Filter & search pure logic', () => {
  assert.equal(UTILS.filterFeatures(DATA.ALL_FEATURES, 'All', '').length, 24);
  assert.ok(UTILS.filterFeatures(DATA.ALL_FEATURES, 'Developer Tools', '').length >= 4);
  assert.ok(UTILS.filterFeatures(DATA.ALL_FEATURES, 'All', 'lwc').length >= 1);
  assert.equal(UTILS.filterFeatures(DATA.ALL_FEATURES, 'All', 'xyznonexistent999').length, 0);
  assert.ok(UTILS.filterReleases(DATA.CHANGELOG_RELEASES, 'All', '').length >= 15);
  assert.ok(UTILS.filterReleases(DATA.CHANGELOG_RELEASES, 'All', 'incognito').length >= 1);
  return 'Feature, release, and keyword filters passed';
});

// QA-08: Article submission validation tests
check('QA-08', 'Article form validation', () => {
  const emptyRes = UTILS.validateArticleSubmission({title: '', url: '', email: ''});
  assert.equal(emptyRes.valid, false);
  assert.ok(emptyRes.errors.title && emptyRes.errors.url && emptyRes.errors.email, 'Expected all 3 errors on empty form');
  const badUrlRes = UTILS.validateArticleSubmission({title: 'Demo Guide', url: 'javascript:alert(1)', email: 'user@example.com'});
  assert.equal(badUrlRes.valid, false);
  assert.ok(badUrlRes.errors.url, 'Expected URL validation error');
  const goodRes = UTILS.validateArticleSubmission({
    title: 'Flow XML Guide',
    url: 'https://sfdcsaga.blogspot.com/demo',
    email: 'sudeerkamat@gmail.com',
  });
  assert.equal(goodRes.valid, true, 'Expected valid submission to pass');
  assert.equal(Object.keys(goodRes.errors).length, 0, 'Unexpected validation errors on valid input');
  return 'Empty, unsafe URL, and valid submission cases passed';
});

// QA-09: SEO, CSP, OpenGraph, JSON-LD validation
check('QA-09', 'SEO, CSP & JSON-LD schema', () => {
  const html = readText('index.html');
  assert.ok(html.includes('Content-Security-Policy'), 'Missing CSP meta tag');
  assert.ok(html.includes('property="og:image"'), 'Missing OG image');
  assert.ok(html.includes('name="twitter:card"'), 'Missing Twitter card');
  assert.ok(html.includes('rel="canonical"'), 'Missing canonical link');
  const ldMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(ldMatch, 'Missing JSON-LD script');
  const jsonLd = JSON.parse(ldMatch[1]);
  assert.equal(jsonLd['@graph'].length, 4, 'Expected 4 JSON-LD entities');
  const swApp = jsonLd['@graph'].find((n) => n['@type'] === 'SoftwareApplication');
  assert.ok(swApp.screenshot.every((u) => u.includes('/images/cws/')), 'JSON-LD screenshots not pointing to /images/cws/');
  const manifest = JSON.parse(readText('public/site.webmanifest'));
  assert.ok(manifest.icons[0].src.startsWith('./images/'), 'Manifest icon path not updated to ./images/');
  return 'CSP, OG, Twitter, canonical, manifest, and 4 JSON-LD entities valid';
});

// QA-10: CSS syntax & sticky-safe rules
check('QA-10', 'CSS hygiene & sticky compatibility', () => {
  const css = readText('stylesheet/styles.css');
  let depth = 0;
  for (const ch of css) {
    if (ch === '{') depth++;
    else if (ch === '}') depth--;
    assert.ok(depth >= 0, 'Unmatched closing brace in CSS');
  }
  assert.equal(depth, 0, `Unclosed CSS blocks: depth=${depth}`);
  assert.ok(css.includes('prefers-reduced-motion'), 'Missing prefers-reduced-motion media query');
  assert.ok(css.includes('overflow-x: clip'), 'Missing overflow-x: clip for sticky compatibility');
  assert.ok(css.includes('.directory-section') && css.includes('.features-cta-section'), 'Missing separated directory/CTA CSS sections');
  assert.ok(!css.includes('url(./assets/') && !css.includes('url(/assets/'), 'Leftover assets/ url() in CSS');
  return `CSS balanced (${css.length} bytes), sticky-safe, reduced-motion ready`;
});

// QA-11: Footer year & About Us profile, projects, and certifications
check('QA-11', 'Footer 2027 & About creator data', () => {
  const appJs = readText('script/app.js');
  assert.ok(appJs.includes('2023 &ndash; 2027'), 'Footer copyright year not updated to 2027');
  const creator = DATA.ABOUT_CREATOR;
  assert.ok(creator.avatar.includes('media.licdn.com'), 'Expected LinkedIn photo URL');
  assert.equal(creator.personalProjects.length, 6, `Expected 6 personal projects, got ${creator.personalProjects.length}`);
  const projectUrls = creator.personalProjects.map((p) => p.url);
  assert.ok(projectUrls.some((u) => u.includes('sfdecoded.github.io')), 'Missing SF Decoded URL');
  assert.ok(projectUrls.some((u) => u.includes('apexforce.netlify.app')), 'Missing ApexForce URL');
  assert.ok(projectUrls.some((u) => u.includes('queryninja.netlify.app')), 'Missing Query Ninja URL');
  assert.ok(projectUrls.some((u) => u.includes('csstudio.netlify.app')), 'Missing CSS Studio URL');
  const totalCerts = creator.certificationGroups.reduce((sum, g) => sum + g.items.length, 0);
  assert.equal(creator.certificationGroups.length, 11, `Expected 11 certification groups, got ${creator.certificationGroups.length}`);
  assert.equal(totalCerts, 40, `Expected 40 total certifications across 11 groups, got ${totalCerts}`);
  assert.ok(creator.channels.some((ch) => ch.id === 'twitter'), 'Missing Twitter channel');
  assert.ok(creator.channels.some((ch) => ch.id === 'instagram'), 'Missing Instagram channel');
  return 'Footer 2027, 6 projects, 40 certifications (11 groups), and all social channels verified';
});

let failed = 0;
for (const r of results) {
  if (r.status === 'FAIL') failed++;
  console.log(`[${r.status}] ${r.id} — ${r.name}${r.detail ? ` :: ${r.detail}` : ''}`);
}
console.log(`\nSummary: ${results.length - failed}/${results.length} static/logic QA checks passed.`);
if (failed > 0) process.exit(1);
