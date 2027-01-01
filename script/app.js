/**
 * Salesforce Revamp — Standalone Vanilla JavaScript Application
 *
 * Pure ES2022 browser code (no React, no TypeScript, no build step required).
 * Content is loaded from ./script/data.js via window.SF_REVAMP_DATA.
 */
(function () {
  'use strict';

  const DATA = window.SF_REVAMP_DATA;
  if (!DATA) {
    console.error('Salesforce Revamp: data.js failed to load.');
    return;
  }

  /* ------------------------------------------------------------------------
   * 1. Inline SVG Icon Library (Zero External CDN Dependency)
   * ------------------------------------------------------------------------ */
  const ICONS = {
    arrowRight: (cls = '') =>
      `<svg class="${cls}" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
    arrowUpRight: (cls = '') =>
      `<svg class="${cls}" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>`,
    search: (cls = '') =>
      `<svg class="${cls}" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
    share: (cls = '') =>
      `<svg class="${cls}" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/></svg>`,
    check: (cls = '') =>
      `<svg class="${cls}" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>`,
    checkCircle: (cls = '') =>
      `<svg class="${cls}" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>`,
    circle: (cls = '') =>
      `<svg class="${cls}" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/></svg>`,
    menu: () =>
      `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>`,
    x: (size = 16) =>
      `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
    maximize: (size = 15) =>
      `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" x2="14" y1="3" y2="10"/><line x1="3" x2="10" y1="21" y2="14"/></svg>`,
    minimize: (size = 15) =>
      `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="4 14 10 14 10 20"/><polyline points="20 10 14 10 14 4"/><line x1="14" x2="21" y1="10" y2="3"/><line x1="3" x2="10" y1="21" y2="14"/></svg>`,
    chevronLeft: () =>
      `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>`,
    chevronRight: () =>
      `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>`,
    chevronDown: (cls = '') =>
      `<svg class="${cls}" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>`,
    star: (size = 16) =>
      `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
    quote: (cls = '') =>
      `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"/><path d="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"/></svg>`,
    sparkles: () =>
      `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/></svg>`,
    shieldCheck: (cls = '') =>
      `<svg class="${cls}" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>`,
    playCircle: (size = 36) =>
      `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8"/></svg>`,
    award: () =>
      `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>`,
    mail: () =>
      `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
    externalLink: () =>
      `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>`,
    sun: (size = 18) =>
      `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`,
    moon: (size = 18) =>
      `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`,
  };

  /* ------------------------------------------------------------------------
   * 2. Pure Security, Filtering & Validation Helpers
   * ------------------------------------------------------------------------ */
  function escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function stripControlChars(value) {
    // eslint-disable-next-line no-control-regex
    return String(value ?? '').replace(/[\u0000-\u001F\u007F]/g, '').trim();
  }

  function isSafeHttpUrl(raw) {
    const cleaned = String(raw ?? '').trim();
    if (!cleaned || /[\u0000-\u001F\u007F]/.test(cleaned)) return false;
    try {
      const parsed = new URL(cleaned);
      if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return false;
      if (parsed.username || parsed.password) return false;
      return true;
    } catch {
      return false;
    }
  }

  function safeHref(raw) {
    if (!raw) return '#';
    const trimmed = String(raw).trim();
    if (!trimmed || /[\u0000-\u001F\u007F]/.test(trimmed)) return '#';
    if (trimmed.startsWith('#')) return trimmed;
    if (trimmed.startsWith('./') && !trimmed.startsWith('.//')) return trimmed;
    if (trimmed.startsWith('/') && !trimmed.startsWith('//') && !trimmed.startsWith('/\\')) {
      return trimmed;
    }
    try {
      const parsed = new URL(trimmed);
      if (!['https:', 'http:', 'mailto:'].includes(parsed.protocol)) return '#';
      if ((parsed.protocol === 'https:' || parsed.protocol === 'http:') && (parsed.username || parsed.password)) {
        return '#';
      }
      return trimmed;
    } catch {
      return '#';
    }
  }

  function buildSafeMailto(recipient, subject, body) {
    const cleanRecipient = stripControlChars(recipient);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanRecipient)) return '#';
    const params = new URLSearchParams();
    const cleanSubject = stripControlChars(subject).slice(0, 160);
    if (cleanSubject) params.set('subject', cleanSubject);
    if (body) {
      // eslint-disable-next-line no-control-regex
      const cleanBody = String(body).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').slice(0, 1500);
      params.set('body', cleanBody);
    }
    const query = params.toString().replace(/\+/g, '%20');
    return query ? `mailto:${cleanRecipient}?${query}` : `mailto:${cleanRecipient}`;
  }

  function filterFeatures(features, category, query) {
    const q = String(query ?? '').trim().toLowerCase();
    return features.filter((item) => {
      if (category !== 'All' && item.category !== category) return false;
      if (!q) return true;
      const hay = [item.title, item.description, item.category, ...(item.keywords || [])]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }

  function filterReleases(releases, tag, query) {
    const q = String(query ?? '').trim().toLowerCase();
    return releases
      .map((release) => {
        const items = release.items.filter((entry) => {
          if (tag !== 'All' && entry.tag !== tag) return false;
          if (!q) return true;
          return (
            release.version.toLowerCase().includes(q) ||
            entry.label.toLowerCase().includes(q) ||
            entry.text.toLowerCase().includes(q)
          );
        });
        return { ...release, items };
      })
      .filter((release) => release.items.length > 0);
  }

  function filterCommands(items, query) {
    const q = String(query ?? '').trim().toLowerCase();
    if (!q) return items;
    return items.filter((item) => {
      const hay = [item.label, item.subtitle, item.group, ...(item.keywords || [])]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }

  function validateArticleSubmission(input) {
    const errors = {};
    const cleanTitle = stripControlChars(input.title);
    const cleanUrl = String(input.url ?? '').trim();
    const cleanEmail = stripControlChars(input.email);

    if (cleanTitle.length < 4) {
      errors.title = 'Enter a title with at least 4 characters.';
    } else if (cleanTitle.length > 120) {
      errors.title = 'Keep the title under 120 characters.';
    }
    if (cleanUrl.length > 500 || !isSafeHttpUrl(cleanUrl)) {
      errors.url = 'Use a valid http:// or https:// link without embedded credentials.';
    }
    if (cleanEmail.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      errors.email = 'Enter a valid email address.';
    }
    return { valid: Object.keys(errors).length === 0, errors };
  }

  /* Expose pure helpers for quick verification */
  window.SF_REVAMP_UTILS = {
    escapeHtml,
    stripControlChars,
    isSafeHttpUrl,
    safeHref,
    buildSafeMailto,
    filterFeatures,
    filterReleases,
    filterCommands,
    validateArticleSubmission,
  };

  /* ------------------------------------------------------------------------
   * 3. Application State
   * ------------------------------------------------------------------------ */
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function parseHashPage() {
    const raw = window.location.hash.replace('#', '').trim().toLowerCase();
    return DATA.VALID_PAGES.includes(raw) ? raw : 'home';
  }

  function loadSavedTheme() {
    try {
      const saved = window.localStorage.getItem('sf-revamp-theme');
      if (saved === 'dark' || saved === 'light') return saved;
    } catch {
      // ignore storage restrictions
    }
    return 'light';
  }

  const state = {
    page: parseHashPage(),
    theme: loadSavedTheme(),
    menuOpen: false,
    copiedStoreLink: false,
    reviewFilter: 'all',
    featureCategory: 'All',
    featureQuery: '',
    activeToolkitGroup: DATA.CWS_TOOLKIT_GROUPS[0].id,
    completedSteps: [],
    changelogTag: 'All',
    changelogQuery: '',
    expandedReleases: ['v1.4.9', 'v1.4.8', 'v1.4.7'],
    articleForm: { title: '', url: '', email: '', errors: {}, submitted: false },
    paletteOpen: false,
    paletteQuery: '',
    paletteIndex: 0,
    lightbox: { open: false, slides: [], index: 0, zoomed: false },
  };

  let activeDeckCleanup = null;
  let activeRevealObserver = null;
  let prevBodyOverflow = '';

  /* ------------------------------------------------------------------------
   * 4. Reusable UI Builders
   * ------------------------------------------------------------------------ */
  function renderStars(count = 5, size = 14) {
    return Array.from({ length: count }, () => ICONS.star(size)).join('');
  }

  function renderNotoIcon(name, size = 46) {
    const src = DATA.NOTO_ASSETS[name] || DATA.NOTO_ASSETS.rocket;
    const fallback = DATA.NOTO_FALLBACKS[name] || '🚀';
    return `<img src="${escapeHtml(src)}" alt="" width="${size}" height="${size}" class="noto-3d-art" data-noto-fallback="${escapeHtml(fallback)}" loading="eager" decoding="async" draggable="false" referrerpolicy="no-referrer" style="width:${size}px;height:${size}px" />`;
  }

  function renderNotoBadge(name, tone = 'primary', size = 'md', shape = 'squircle') {
    const iconSize = size === 'xl' ? 80 : size === 'lg' ? 58 : size === 'sm' ? 32 : 46;
    const shapeCls = shape === 'circle' ? ' clay-circle' : '';
    return `<div class="clay-badge-3d clay-badge-${escapeHtml(tone)} clay-${escapeHtml(size)}${shapeCls}">${renderNotoIcon(name, iconSize)}</div>`;
  }

  function renderTiltCard(innerHtml, extraClass = '', maxTilt = 6) {
    return `<div class="md-card tilt-card ${extraClass}" data-tilt-card data-max-tilt="${maxTilt}"><div class="tilt-sheen" aria-hidden="true"></div><div class="tilt-inner">${innerHtml}</div></div>`;
  }

  /* ------------------------------------------------------------------------
   * 5. SEO & Theme Helpers
   * ------------------------------------------------------------------------ */
  function syncSeoMeta(page) {
    const seo = DATA.PAGE_SEO[page] || DATA.PAGE_SEO.home;
    document.title = seo.title;
    const base = DATA.SITE_LINKS.officialWebsite.replace(/\/$/, '');
    const pageUrl = page === 'home' ? `${base}/` : `${base}/#${page}`;
    const set = (selector, attr, val) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute(attr, val);
    };
    set('meta[name="description"]', 'content', seo.description);
    set('meta[property="og:title"]', 'content', seo.title);
    set('meta[property="og:description"]', 'content', seo.description);
    set('meta[property="og:url"]', 'content', pageUrl);
    set('meta[name="twitter:title"]', 'content', seo.title);
    set('meta[name="twitter:description"]', 'content', seo.description);
    set('link[rel="canonical"]', 'href', pageUrl);
  }

  function applyTheme(nextTheme) {
    const mode = nextTheme === 'dark' ? 'dark' : 'light';
    state.theme = mode;
    document.documentElement.setAttribute('data-theme', mode);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', mode === 'dark' ? '#071124' : '#0f62d8');
    try {
      window.localStorage.setItem('sf-revamp-theme', mode);
    } catch {
      // ignore storage errors
    }
    const isDark = mode === 'dark';
    document.querySelectorAll('[data-toggle-theme]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(isDark));
      btn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
      btn.setAttribute('title', isDark ? 'Switch to light mode' : 'Switch to dark mode');
      btn.innerHTML = isDark ? ICONS.sun(18) : ICONS.moon(18);
    });
  }

  function toggleTheme() {
    applyTheme(state.theme === 'dark' ? 'light' : 'dark');
  }

  function navigate(page, push = true) {
    const target = DATA.VALID_PAGES.includes(page) ? page : 'home';
    state.page = target;
    state.menuOpen = false;
    if (push) {
      const nextHash = target === 'home' ? '' : `#${target}`;
      if (window.location.hash !== nextHash) {
        window.history.pushState(null, '', nextHash || window.location.pathname);
      }
    }
    syncSeoMeta(target);
    renderHeader();
    renderPage();
    window.scrollTo({ top: 0, behavior: 'auto' });
    updateScrollEffects();
  }

  /* ------------------------------------------------------------------------
   * 6. Header & Footer Renderers
   * ------------------------------------------------------------------------ */
  function renderHeader() {
    const header = document.getElementById('site-header');
    if (!header) return;

    const desktopLinks = DATA.NAV_ITEMS.map((item) => {
      const active = state.page === item.id;
      return `<button type="button" class="nav-link${active ? ' is-active' : ''}" data-nav="${escapeHtml(item.id)}"${active ? ' aria-current="page"' : ''}>${escapeHtml(item.label)}</button>`;
    }).join('');

    const mobileLinks = [{ id: 'home', label: 'Home' }, ...DATA.NAV_ITEMS]
      .map((item) => {
        const active = state.page === item.id;
        return `<button type="button" class="mobile-nav-link${active ? ' is-active' : ''}" data-nav="${escapeHtml(item.id)}"${active ? ' aria-current="page"' : ''}>${escapeHtml(item.label)}</button>`;
      })
      .join('');

    header.innerHTML = `
      <div class="container navbar-inner">
        <button type="button" class="brand-btn" data-nav="home">
          <img src="${escapeHtml(DATA.LOGO_URL)}" alt="" class="brand-logo" />
          <span>Salesforce Revamp</span>
        </button>

        <nav class="desktop-nav" aria-label="Primary navigation">${desktopLinks}</nav>

        <div class="header-actions">
          <a href="${escapeHtml(safeHref(DATA.SITE_LINKS.chromeWebStore))}" target="_blank" rel="noopener noreferrer" class="m3-btn btn-primary-sm header-cta">
            Add to Chrome
          </a>
          <button
            type="button"
            class="theme-toggle-btn"
            data-toggle-theme
            aria-pressed="${state.theme === 'dark'}"
            aria-label="${state.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}"
            title="${state.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}"
          >
            ${state.theme === 'dark' ? ICONS.sun(18) : ICONS.moon(18)}
          </button>
          <button
            type="button"
            class="mobile-menu-btn"
            data-toggle-menu
            aria-expanded="${state.menuOpen}"
            aria-label="${state.menuOpen ? 'Close navigation menu' : 'Open navigation menu'}"
          >
            ${state.menuOpen ? ICONS.x(20) : ICONS.menu()}
          </button>
        </div>
      </div>
      <nav class="mobile-nav-drawer" aria-label="Mobile navigation"${state.menuOpen ? '' : ' hidden'}>
        <div class="mobile-nav-list">
          ${mobileLinks}
          <a href="${escapeHtml(safeHref(DATA.SITE_LINKS.chromeWebStore))}" target="_blank" rel="noopener noreferrer" class="m3-btn btn-primary mobile-nav-cta">
            Add to Chrome
          </a>
        </div>
      </nav>
    `;
  }

  function renderFooter() {
    const footer = document.getElementById('site-footer');
    if (!footer) return;
    const links = DATA.SITE_LINKS;
    const cws = DATA.CWS_DETAILS;

    footer.innerHTML = `
      <div class="container footer-inner">
        <div class="footer-top">
          <div class="footer-brand-col">
            <button type="button" class="brand-btn" data-nav="home">Salesforce Revamp</button>
            <p style="margin-top:0.75rem;font-size:0.875rem;line-height:1.6" class="text-muted">
              Built for the Salesforce community by
              <button type="button" class="inline-link" data-nav="about">Sudeer Kamat</button>.
              Simplicity, local privacy, and faster daily workflows inside your browser.
            </p>
            <p style="margin-top:0.5rem;font-size:0.875rem" class="text-muted">
              Support: <a href="mailto:${escapeHtml(links.contactEmail)}" style="color:var(--md-on-surface)" class="inline-link">${escapeHtml(links.contactEmail)}</a>
            </p>
          </div>

          <div class="footer-links-grid">
            <div class="footer-col">
              <span class="footer-col-title">Explore</span>
              <button type="button" class="footer-link" data-nav="features">Features</button>
              <button type="button" class="footer-link" data-nav="installation">Installation</button>
              <button type="button" class="footer-link" data-nav="changelog">Changelog</button>
              <button type="button" class="footer-link" data-nav="about">About Creator</button>
            </div>
            <div class="footer-col">
              <span class="footer-col-title">Resources</span>
              <button type="button" class="footer-link" data-nav="articles">Articles</button>
              <button type="button" class="footer-link" data-nav="security">Security &amp; Trust</button>
              <a href="${escapeHtml(safeHref(links.developerBlog))}" target="_blank" rel="noopener noreferrer" class="footer-link">SFDC SAGA Blog</a>
              <a href="${escapeHtml(safeHref(links.developerYouTube))}" target="_blank" rel="noopener noreferrer" class="footer-link">YouTube (@sfdcsaga)</a>
            </div>
            <div class="footer-col">
              <span class="footer-col-title">Chrome Store</span>
              <a href="${escapeHtml(safeHref(links.chromeWebStore))}" target="_blank" rel="noopener noreferrer" class="footer-link">Store Listing</a>
              <a href="${escapeHtml(safeHref(links.chromeWebStoreReviews))}" target="_blank" rel="noopener noreferrer" class="footer-link">Reviews (${escapeHtml(cws.ratingCount)})</a>
              <a href="${escapeHtml(safeHref(links.developerLinkedIn))}" target="_blank" rel="noopener noreferrer" class="footer-link">LinkedIn</a>
              <a href="${escapeHtml(safeHref(links.developerTrailhead))}" target="_blank" rel="noopener noreferrer" class="footer-link">Trailhead</a>
            </div>
          </div>
        </div>

        <div class="footer-bottom">
          <p style="line-height:1.6">${escapeHtml(cws.trademarkNote)}</p>
          <div class="footer-meta-row">
            <span>&copy; 2023 &ndash; 2027 Salesforce Revamp &middot; v${escapeHtml(cws.version)} (${escapeHtml(cws.size)})</span>
            <span>Local-first Chrome Extension &middot; API Version 68 ready</span>
          </div>
        </div>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
   * 7. Reviews Section Renderer
   * ------------------------------------------------------------------------ */
  const REVIEW_PASTELS = [
    {
      surface: 'radial-gradient(circle at 90% 12%, rgba(0, 161, 224, 0.18), transparent 52%), linear-gradient(155deg, #ffffff 0%, #ebf6ff 100%)',
      avatarBg: '#d4ecff',
      avatarText: '#034a78',
    },
    {
      surface: 'radial-gradient(circle at 88% 12%, rgba(16, 185, 129, 0.16), transparent 52%), linear-gradient(155deg, #ffffff 0%, #eafbf4 100%)',
      avatarBg: '#cdf5e4',
      avatarText: '#094f35',
    },
    {
      surface: 'radial-gradient(circle at 88% 12%, rgba(124, 92, 255, 0.16), transparent 52%), linear-gradient(155deg, #ffffff 0%, #f3efff 100%)',
      avatarBg: '#e7dfff',
      avatarText: '#3a1b8f',
    },
    {
      surface: 'radial-gradient(circle at 88% 12%, rgba(249, 115, 22, 0.15), transparent 52%), linear-gradient(155deg, #ffffff 0%, #fff4ee 100%)',
      avatarBg: '#ffe0d0',
      avatarText: '#7a2d10',
    },
  ];

  function renderReviewsBody() {
    const featured = DATA.CWS_REVIEWS.slice(0, 4);
    const quickQuotes = DATA.CWS_REVIEWS.slice(4);
    const filter = state.reviewFilter;

    if (filter === 'all') {
      const hero = featured[0];
      const secondary = featured.slice(1);
      const marqueeItems = [...quickQuotes, ...quickQuotes]
        .map((r, idx) => {
          const p = REVIEW_PASTELS[idx % REVIEW_PASTELS.length];
          const hidden = idx >= quickQuotes.length ? ' aria-hidden="true"' : '';
          return `
            <figure class="marquee-pill"${hidden}>
              <span class="marquee-avatar" style="background:${p.avatarBg};color:${p.avatarText}">${escapeHtml(r.initials)}</span>
              <div>
                <div class="marquee-author-row">
                  <span class="marquee-author">${escapeHtml(r.author)}</span>
                  <span class="stars-row">${renderStars(5, 10)}</span>
                </div>
                <blockquote class="marquee-quote">&ldquo;${escapeHtml(r.quote)}&rdquo;</blockquote>
              </div>
            </figure>
          `;
        })
        .join('');

      return `
        <div class="reviews-bento">
          <figure class="spotlight-review-card m3-spring-in">
            ${ICONS.quote('quote-watermark')}
            <div class="spotlight-review-inner">
              <div class="spotlight-quote-col">
                <div class="stars-row" aria-label="5 out of 5 stars">
                  ${renderStars(5, 18)}
                  <span class="spotlight-label">Spotlight Review</span>
                </div>
                <blockquote class="spotlight-quote-text">&ldquo;${escapeHtml(hero.quote)}&rdquo;</blockquote>
              </div>
              <figcaption class="review-author">
                <span class="avatar-squircle-lg">${escapeHtml(hero.initials)}</span>
                <div>
                  <div class="review-author-name" style="font-size:1rem">${escapeHtml(hero.author)}</div>
                  <div class="review-author-sub">Verified Chrome Web Store Review</div>
                </div>
              </figcaption>
            </div>
          </figure>

          <div class="review-grid-3">
            ${secondary
              .map((r, idx) => {
                const tintIdx = (idx + 1) % REVIEW_PASTELS.length;
                const p = REVIEW_PASTELS[tintIdx];
                return `
                  <figure class="review-card review-card-tint-${tintIdx} m3-spring-in" style="animation-delay:${(idx + 1) * 70}ms">
                    <div>
                      <div class="stars-row" aria-label="${r.rating} out of 5 stars">${renderStars(r.rating, 14)}</div>
                      <blockquote class="review-card-quote">&ldquo;${escapeHtml(r.quote)}&rdquo;</blockquote>
                    </div>
                    <figcaption class="review-card-footer">
                      <span class="avatar-squircle-sm" style="background:${p.avatarBg};color:${p.avatarText}">${escapeHtml(r.initials)}</span>
                      <div class="min-w-0">
                        <div class="review-author-name truncate">${escapeHtml(r.author)}</div>
                        <div class="review-author-sub">Chrome Web Store</div>
                      </div>
                    </figcaption>
                  </figure>
                `;
              })
              .join('')}
          </div>

          <div>
            <p class="marquee-label">More quick praise &middot; Hover to pause</p>
            <div class="m3-marquee-wrapper">
              <div class="m3-marquee-track">${marqueeItems}</div>
            </div>
          </div>
        </div>
      `;
    }

    let list = DATA.CWS_REVIEWS;
    if (filter === 'featured') list = featured;
    else if (filter === 'quick') list = quickQuotes;
    else if (filter === 'dev') {
      list = DATA.CWS_REVIEWS.filter((r) =>
        /(developer|apex|api|testing|session|engineering)/i.test(r.quote)
      );
    }

    return `
      <div class="review-grid-3" style="margin-top:1.75rem">
        ${list
          .map((r, idx) => {
            const tintIdx = idx % REVIEW_PASTELS.length;
            const p = REVIEW_PASTELS[tintIdx];
            return `
              <figure class="review-card review-card-tint-${tintIdx} m3-spring-in" style="animation-delay:${idx * 55}ms">
                <div>
                  <div class="stars-row" aria-label="${r.rating} out of 5 stars">${renderStars(r.rating, 14)}</div>
                  <blockquote class="review-card-quote">&ldquo;${escapeHtml(r.quote)}&rdquo;</blockquote>
                </div>
                <figcaption class="review-card-footer">
                  <span class="avatar-squircle-sm" style="background:${p.avatarBg};color:${p.avatarText}">${escapeHtml(r.initials)}</span>
                  <div class="min-w-0">
                    <div class="review-author-name truncate">${escapeHtml(r.author)}</div>
                    <div class="review-author-sub">Chrome Web Store Review</div>
                  </div>
                </figcaption>
              </figure>
            `;
          })
          .join('')}
      </div>
    `;
  }

  function renderReviewsSection() {
    const filters = [
      { id: 'all', label: 'All Reviews' },
      { id: 'featured', label: 'Featured' },
      { id: 'quick', label: 'Quick Praise' },
      { id: 'dev', label: 'Dev & Testing' },
    ];
    const cws = DATA.CWS_DETAILS;

    return `
      <section id="reviews" class="container reviews-section">
        <div class="reviews-header">
          <div style="max-width:36rem">
            <p class="section-eyebrow">Community Voices</p>
            <h2 class="reviews-title">Trusted daily by ${escapeHtml(cws.storeUsers)} Salesforce pros</h2>
            <p class="reviews-note">${escapeHtml(cws.feedbackNote)}</p>
          </div>

          <div class="rating-spotlight">
            <div class="rating-badge-wrap">
              <svg class="rating-scallop" viewBox="0 0 80 80" aria-hidden="true">
                <path fill="currentColor" d="M40 4c5.2 0 7.6 5.4 12.4 7.4 4.8 2 10.6-.2 14.3 3.5 3.7 3.7 1.5 9.5 3.5 14.3C72.2 34 77.6 36.4 77.6 41.6s-5.4 7.6-7.4 12.4c-2 4.8.2 10.6-3.5 14.3-3.7 3.7-9.5 1.5-14.3 3.5C47.6 73.8 45.2 79.2 40 79.2s-7.6-5.4-12.4-7.4c-4.8-2-10.6.2-14.3-3.5-3.7-3.7-1.5-9.5-3.5-14.3C7.8 49.2 2.4 46.8 2.4 41.6s5.4-7.6 7.4-12.4c2-4.8-.2-10.6 3.5-14.3 3.7-3.7 9.5-1.5 14.3-3.5C32.4 9.4 34.8 4 40 4Z"/>
              </svg>
              <span class="rating-number">${escapeHtml(cws.rating)}</span>
            </div>
            <div class="rating-details">
              <div class="stars-row" aria-label="5 out of 5 stars">${renderStars(5, 18)}</div>
              <p class="rating-meta">${escapeHtml(cws.ratingCount)} &middot; ${escapeHtml(cws.storeUsers)} users</p>
              <a href="${escapeHtml(safeHref(DATA.SITE_LINKS.chromeWebStoreReviews))}" target="_blank" rel="noopener noreferrer" class="m3-btn rating-link">
                Read all on Chrome Store ${ICONS.arrowUpRight()}
              </a>
            </div>
          </div>
        </div>

        <div role="tablist" aria-label="Filter reviews" class="filter-bar" id="reviews-filter-bar">
          ${filters
            .map(
              (f) =>
                `<button type="button" role="tab" aria-selected="${state.reviewFilter === f.id}" class="m3-btn filter-tab${state.reviewFilter === f.id ? ' is-active' : ''}" data-review-filter="${f.id}">${escapeHtml(f.label)}</button>`
            )
            .join('')}
        </div>

        <div id="reviews-content">${renderReviewsBody()}</div>
      </section>
    `;
  }

  /* ------------------------------------------------------------------------
   * 8. Page View Renderers (All 7 Views)
   * ------------------------------------------------------------------------ */
  function renderHomeView() {
    const cws = DATA.CWS_DETAILS;

    const stats = DATA.TRUST_STATS.map(
      (st) => `
        <div class="md-card stat-card">
          <span class="stat-value">${escapeHtml(st.value)}</span>
          <span class="stat-label">${escapeHtml(st.label)}</span>
          <span class="stat-detail">${escapeHtml(st.detail)}</span>
        </div>
      `
    ).join('');

    const highlights = DATA.KEY_FEATURES_PREVIEW.map(
      (f, idx) => `
        <div class="reveal" style="height:100%;transition-delay:${idx * 60}ms">
          ${renderTiltCard(
            `
            <div class="highlight-card-body">
              <div>
                <button type="button" class="preview-thumb-btn" data-open-home-lightbox="${idx}" aria-label="Preview ${escapeHtml(f.title)} feature">
                  <img src="${escapeHtml(f.image)}" alt="${escapeHtml(f.title)} feature preview" loading="lazy" decoding="async" referrerpolicy="no-referrer" />
                  <span class="preview-expand-chip">${ICONS.maximize(14)}</span>
                </button>
                <div class="highlight-text">
                  <h3 class="highlight-title">${escapeHtml(f.title)}</h3>
                  <p class="highlight-desc">${escapeHtml(f.description)}</p>
                </div>
              </div>
              <p class="highlight-meta">${escapeHtml(f.meta)}</p>
            </div>
            `,
            'highlight-card'
          )}
        </div>
      `
    ).join('');

    return `
      <div class="page-view">
        <!-- 1. Hero -->
        <section class="hero-section">
          <div class="container hero-inner">
            <div class="hero-grid">
              <div class="hero-stage-col">
                <div class="hero-logo-stage" id="hero-logo-stage">
                  <div class="hero-halo hero-halo-a" aria-hidden="true"></div>
                  <div class="hero-halo hero-halo-b" aria-hidden="true"></div>

                  <button type="button" class="hero-logo-btn" id="hero-logo-btn" aria-label="Boost the Salesforce Revamp 3D logo">
                    <div class="hero-logo-levitate">
                      <div class="thruster-puffs" aria-hidden="true">
                        <span class="puff puff-1"></span>
                        <span class="puff puff-2"></span>
                        <span class="puff puff-3"></span>
                      </div>
                      <img src="${escapeHtml(DATA.LOGO_URL)}" alt="Salesforce Revamp 3D Cloud and Rocket Logo" class="hero-logo-img" fetchpriority="high" draggable="false" />
                    </div>
                  </button>

                  <div class="stage-badge stage-badge-tl" data-stage-badge="-0.9,-0.9,-10" aria-hidden="true">
                    <div class="stage-badge-inner-slow">${renderNotoBadge('lightning', 'tertiary', 'md', 'circle')}</div>
                  </div>
                  <div class="stage-badge stage-badge-tr" data-stage-badge="1.1,-0.8,9" aria-hidden="true">
                    <div class="stage-badge-inner-delay">${renderNotoBadge('magnifier', 'primary', 'md', 'squircle')}</div>
                  </div>
                  <div class="stage-badge stage-badge-bl" data-stage-badge="0.8,1.1,-7" aria-hidden="true">
                    <div class="stage-badge-inner-soft">${renderNotoBadge('palette', 'coral', 'md', 'squircle')}</div>
                  </div>
                  <div class="stage-badge stage-badge-br" data-stage-badge="-1.0,0.9,8" aria-hidden="true">
                    <div class="stage-badge-inner-slow">${renderNotoBadge('shield', 'secondary', 'md', 'circle')}</div>
                  </div>
                </div>
              </div>

              <div class="hero-copy-col">
                <p class="hero-eyebrow">Free Chrome Extension &middot; Built for Salesforce Lightning &amp; Classic</p>
                <h1 class="hero-title">Work smarter in Salesforce</h1>
                <p class="hero-subtitle">
                  Speed up daily Salesforce Lightning work with inline API field names, Flow XML
                  tools, smart cache refresh, and UI cleanup &mdash; 100% local with zero tracking.
                </p>

                <div class="hero-actions">
                  <a href="${escapeHtml(safeHref(DATA.SITE_LINKS.chromeWebStore))}" target="_blank" rel="noopener noreferrer" class="m3-btn btn-primary">
                    Install from Chrome Web Store ${ICONS.arrowUpRight()}
                  </a>
                  <button type="button" class="m3-btn btn-secondary" data-nav="features">
                    Browse ${DATA.ALL_FEATURES.length} Features ${ICONS.arrowRight()}
                  </button>
                </div>

                <div class="hero-dock md-glass">
                  <button type="button" class="dock-search-btn" data-open-palette aria-label="Open Quick Find search">
                    <span class="dock-search-icon">${ICONS.search()}</span>
                    <span class="dock-search-placeholder">Quick Find features, tools, releases&hellip;</span>
                    <kbd class="dock-kbd">&#8984;K</kbd>
                  </button>
                  <span class="dock-divider" aria-hidden="true"></span>
                  <button type="button" class="dock-btn dock-share" id="share-store-btn" data-share-store aria-live="polite">
                    ${state.copiedStoreLink ? `${ICONS.check()}<span>Copied link</span>` : `${ICONS.share()}<span>Share</span>`}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- 2. Chrome Web Store Stats Strip -->
        <section class="container stats-section">
          <div class="reveal">
            <div class="stats-grid">${stats}</div>
          </div>
        </section>

        <!-- 3. 4 Featured Highlights -->
        <section class="container highlights-section">
          <div class="reveal">
            <div class="section-header-row">
              <div style="max-width:36rem">
                <p class="section-eyebrow">Featured Highlights</p>
                <h2 class="section-title">Built for everyday Salesforce speed</h2>
              </div>
              <button type="button" class="m3-btn btn-pill-soft" data-nav="features" style="align-self:flex-start">
                See all ${DATA.ALL_FEATURES.length} features ${ICONS.arrowRight()}
              </button>
            </div>
          </div>
          <div class="highlights-grid">${highlights}</div>
        </section>

        <!-- 4. Material 3 Expressive Reviews -->
        <div class="reveal">${renderReviewsSection()}</div>

        <!-- 5. Compact Final CTA -->
        <section class="container final-cta-section">
          <div class="reveal">
            <div class="md-card-elevated final-cta-card">
              <div class="final-cta-inner">
                <div style="max-width:42rem">
                  <p style="font-size:0.75rem;font-weight:600;color:var(--md-primary)">
                    ${escapeHtml(cws.publisher)} &middot; v${escapeHtml(cws.version)} &middot; ${escapeHtml(cws.size)}
                  </p>
                  <h2 class="section-title" style="margin-top:0.5rem">
                    Crafted for admins and developers who live in Salesforce
                  </h2>
                  <p style="margin-top:0.75rem;font-size:0.95rem;line-height:1.6" class="text-muted">
                    Zero analytics, zero tracking, and zero off-device requests. Maintained by
                    <button type="button" class="inline-link" data-nav="about">Sudeer Kamat</button>.
                  </p>
                </div>
                <div class="flex-row-wrap" style="flex-shrink:0">
                  <a href="${escapeHtml(safeHref(DATA.SITE_LINKS.chromeWebStore))}" target="_blank" rel="noopener noreferrer" class="m3-btn btn-primary">
                    Install Extension ${ICONS.arrowUpRight()}
                  </a>
                  <button type="button" class="m3-btn btn-secondary" data-nav="installation">
                    Install Guide
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    `;
  }

  function renderDirectoryCardInner() {
    const activeGroup =
      DATA.CWS_TOOLKIT_GROUPS.find((g) => g.id === state.activeToolkitGroup) ||
      DATA.CWS_TOOLKIT_GROUPS[0];
    const totalTools = DATA.CWS_TOOLKIT_GROUPS.reduce((sum, g) => sum + g.items.length, 0);

    return `
      <div class="directory-header">
        <div>
          <span class="directory-badge">Complete v${escapeHtml(DATA.CWS_DETAILS.version)} Directory &middot; ${totalTools} Tools</span>
          <h2 class="deck-title">Every shortcut included inside Salesforce Revamp</h2>
        </div>
        <div class="directory-tabs" role="tablist" aria-label="Chrome Web Store feature groups">
          ${DATA.CWS_TOOLKIT_GROUPS.map((g) => {
            const active = g.id === activeGroup.id;
            return `<button type="button" role="tab" aria-selected="${active}" class="m3-btn filter-tab${active ? ' is-active' : ''}" data-toolkit-group="${escapeHtml(g.id)}" style="height:2.25rem;padding-inline:0.9rem;font-size:0.75rem">${escapeHtml(g.label)}</button>`;
          }).join('')}
        </div>
      </div>
      <p class="directory-tagline">${escapeHtml(activeGroup.tagline)}</p>
      <div class="directory-grid">
        ${activeGroup.items
          .map(
            (item) => `
              <div class="directory-item">
                <div class="directory-item-head">
                  <h3 class="directory-item-title">${escapeHtml(item.title)}</h3>
                  ${item.badge ? `<span class="directory-item-badge">${escapeHtml(item.badge)}</span>` : ''}
                </div>
                <p class="directory-item-detail">${escapeHtml(item.detail)}</p>
              </div>
            `
          )
          .join('')}
      </div>
    `;
  }

  function renderFeaturesDeckMarkup() {
    const filtered = filterFeatures(DATA.ALL_FEATURES, state.featureCategory, state.featureQuery);

    if (filtered.length === 0) {
      return `
        <div class="md-card-elevated empty-state-card m3-spring-in">
          <div style="color:var(--md-primary);opacity:0.75;display:flex;justify-content:center">${ICONS.search()}</div>
          <h2 style="margin-top:1rem;font-size:1.25rem;font-weight:700">No matching features found</h2>
          <p class="text-muted" style="margin-top:0.5rem;font-size:0.875rem">Try clearing your search or switching back to All features.</p>
          <button type="button" class="m3-btn btn-primary" data-reset-features style="margin-top:1.5rem">
            Show all ${DATA.ALL_FEATURES.length} features
          </button>
        </div>
      `;
    }

    const featureCards = filtered
      .map((feature, idx) => {
        const theme = DATA.CATEGORY_THEMES[feature.category] || DATA.CATEGORY_THEMES['Admin Tools'];
        const num = String(idx + 1).padStart(2, '0');
        const tot = String(filtered.length).padStart(2, '0');
        const idxSm = Math.min(idx, 2);
        const idxMd = Math.min(idx, 3);
        const idxLg = Math.min(idx, 5);
        return `
          <div class="deck-slot" data-deck-slot data-testid="deck-card-${idx + 1}" style="--deck-idx-sm:${idxSm};--deck-idx-md:${idxMd};--deck-idx-lg:${idxLg};z-index:${idx + 1}">
            <article class="deck-card" data-deck-card data-cat="${escapeHtml(feature.category)}" style="background:${theme.surface}">
              <div class="deck-accent-bar" style="background:${theme.accentBar}" aria-hidden="true"></div>
              <div class="deck-card-grid">
                <div class="deck-text-col">
                  <div class="deck-meta-row">
                    <span class="deck-index-pill">${num} / ${tot}</span>
                    <span class="deck-category-pill" style="background:${theme.chipBg};color:${theme.chipText}">${escapeHtml(feature.category)}</span>
                  </div>
                  <h2 class="deck-title">${escapeHtml(feature.title)}</h2>
                  <p class="deck-desc">${escapeHtml(feature.description)}</p>
                  <button type="button" class="m3-btn btn-primary" data-open-feature-lightbox="${idx}" style="margin-top:1.5rem;height:2.75rem;padding-inline:1.5rem;font-size:0.8125rem">
                    ${ICONS.maximize(14)} Preview Feature
                  </button>
                </div>
                <div class="deck-media-col">
                  <button type="button" class="deck-preview-btn" data-open-feature-lightbox="${idx}" aria-label="Enlarge ${escapeHtml(feature.title)} feature preview">
                    <img src="${escapeHtml(feature.image)}" alt="${escapeHtml(feature.title)} feature preview" loading="${idx < 2 ? 'eager' : 'lazy'}" decoding="async" referrerpolicy="no-referrer" />
                    <span class="deck-expand-badge">${ICONS.maximize(16)}</span>
                  </button>
                </div>
              </div>
            </article>
          </div>
        `;
      })
      .join('');

    return `<div class="features-deck">${featureCards}</div>`;
  }

  function renderFeaturesAfterDeckMarkup() {
    return `
      <section aria-label="Complete shortcut directory" data-testid="deck-card-directory" class="container directory-section">
        <article class="directory-card">
          <div class="deck-accent-bar" style="background:linear-gradient(90deg, #00a1e0 0%, #04e1cb 45%, #7c5cff 100%)" aria-hidden="true"></div>
          <div class="directory-card-body" id="toolkit-directory-body">${renderDirectoryCardInner()}</div>
        </article>
      </section>

      <section aria-label="Install Salesforce Revamp" data-testid="deck-card-cta" class="container features-cta-section">
        <article class="features-cta-card">
          <div class="deck-accent-bar" style="background:linear-gradient(90deg, #04e1cb 0%, #0f62d8 50%, #ec4899 100%)" aria-hidden="true"></div>
          <div class="features-cta-inner">
            <div style="max-width:42rem">
              <span class="deck-index-pill" style="color:var(--md-primary)">Ready to Install &middot; v${escapeHtml(DATA.CWS_DETAILS.version)}</span>
              <h2 class="deck-title" style="font-size:clamp(1.65rem,3.4vw,2.35rem)">
                All ${DATA.ALL_FEATURES.length} features in one lightweight ${escapeHtml(DATA.CWS_DETAILS.size)} extension
              </h2>
              <p class="deck-desc">
                Updated ${escapeHtml(DATA.CWS_DETAILS.updated)} &middot; 100% local in your browser &middot; Rated
                <strong style="color:var(--md-on-surface)">${escapeHtml(DATA.CWS_DETAILS.rating)} <span style="color:#f59e0b;display:inline-flex;vertical-align:middle">${ICONS.star(14)}</span></strong>
                by ${escapeHtml(DATA.CWS_DETAILS.storeUsers)} Salesforce professionals.
              </p>
            </div>
            <div class="flex-row-wrap" style="flex-shrink:0">
              <a href="${escapeHtml(safeHref(DATA.SITE_LINKS.chromeWebStore))}" target="_blank" rel="noopener noreferrer" class="m3-btn btn-primary">
                Install from Chrome Web Store ${ICONS.arrowUpRight()}
              </a>
              <button type="button" class="m3-btn btn-secondary" data-scroll-top>Back to top</button>
            </div>
          </div>
        </article>
      </section>
    `;
  }

  function renderFeaturesView() {
    const totalTools = DATA.CWS_TOOLKIT_GROUPS.reduce((sum, g) => sum + g.items.length, 0);
    const filteredCount = filterFeatures(DATA.ALL_FEATURES, state.featureCategory, state.featureQuery).length;
    const showAfterDeck = state.featureCategory === 'All' && state.featureQuery.trim() === '';

    return `
      <div class="page-view">
        <section class="page-hero">
          <div class="container" style="padding-top:3rem;padding-bottom:2.5rem">
            <div class="section-header-row">
              <div style="max-width:42rem">
                <p class="page-eyebrow">${ICONS.sparkles()} ${DATA.ALL_FEATURES.length} Features &middot; ${totalTools} Tools &middot; v${escapeHtml(DATA.CWS_DETAILS.version)}</p>
                <h1 class="page-title">Salesforce Revamp Features</h1>
                <p class="page-subtitle">
                  Scroll straight through all ${DATA.ALL_FEATURES.length} features as each card glides up
                  and stacks smoothly &mdash; no hidden tabs needed. Click any preview to enlarge.
                </p>
              </div>
              <a href="${escapeHtml(safeHref(DATA.SITE_LINKS.chromeWebStore))}" target="_blank" rel="noopener noreferrer" class="m3-btn btn-primary" style="align-self:flex-start">
                Add to Chrome ${ICONS.arrowUpRight()}
              </a>
            </div>

            <div class="features-controls">
              <div role="tablist" aria-label="Filter features by category" class="flex-row-wrap" style="gap:0.375rem" id="feature-category-tabs">
                ${DATA.FEATURE_CATEGORIES.map((cat) => {
                  const active = state.featureCategory === cat;
                  const label = cat === 'All' ? `All (${DATA.ALL_FEATURES.length})` : cat;
                  return `<button type="button" role="tab" aria-selected="${active}" class="m3-btn filter-tab${active ? ' is-active' : ''}" data-feature-cat="${escapeHtml(cat)}">${escapeHtml(label)}</button>`;
                }).join('')}
              </div>

              <div class="search-wrap">
                <label for="feature-search" class="sr-only">Search features</label>
                <span class="search-icon">${ICONS.search()}</span>
                <input id="feature-search" type="search" class="search-input" value="${escapeHtml(state.featureQuery)}" placeholder="Search features (Flow, API, LWC)" autocomplete="off" />
                <button type="button" id="feature-search-clear" class="search-clear" aria-label="Clear feature search"${state.featureQuery ? '' : ' hidden'}>${ICONS.x(15)}</button>
              </div>
            </div>

            <p class="features-count" id="features-count-label">
              Showing ${filteredCount} of ${DATA.ALL_FEATURES.length} features${state.featureCategory !== 'All' ? ` in ${escapeHtml(state.featureCategory)}` : ''} &middot; Scroll down to stack every card
            </p>
          </div>
        </section>

        <section aria-label="All features sticky card deck" data-testid="features-deck" class="container features-deck-section" id="features-deck-mount">
          ${renderFeaturesDeckMarkup()}
        </section>

        <div id="features-after-deck" class="features-after-deck"${showAfterDeck ? '' : ' hidden'}>
          ${renderFeaturesAfterDeckMarkup()}
        </div>
      </div>
    `;
  }

  function renderInstallationView() {
    return `
      <div class="page-view">
        <section class="page-hero-soft">
          <div class="container page-hero-inner">
            <div style="max-width:42rem">
              <p class="page-eyebrow">Setup Guide</p>
              <h1 class="page-title">Install Salesforce Revamp</h1>
              <p class="page-subtitle">Quick four-step checklist to add Salesforce Revamp to Chrome, Brave, or Kiwi Browser on Android.</p>
            </div>
            <div class="page-hero-badge">${renderNotoBadge('rocket', 'tertiary', 'xl', 'squircle')}</div>
          </div>
        </section>

        <section class="container section-pad">
          <div class="install-grid">
            <div class="install-main stack-md">
              <div style="display:flex;align-items:center;justify-content:space-between">
                <h2 style="font-size:1.25rem;font-weight:700">Setup Checklist</h2>
                <span id="install-progress-label" class="font-mono-code text-muted" style="font-size:0.75rem;font-weight:500">
                  ${state.completedSteps.length} / ${DATA.INSTALL_STEPS_FULL.length} completed
                </span>
              </div>

              ${DATA.INSTALL_STEPS_FULL.map((item) => {
                const done = state.completedSteps.includes(item.step);
                return `
                  <button type="button" class="md-card install-step-btn${done ? ' is-done' : ''}" data-toggle-step="${escapeHtml(item.step)}" aria-pressed="${done}">
                    ${renderNotoBadge(item.iconKey, item.tone, 'md', 'squircle')}
                    <div class="min-w-0" style="flex:1">
                      <div style="display:flex;align-items:center;justify-content:space-between;gap:0.75rem">
                        <h3 style="font-size:1.125rem;font-weight:700">Step ${Number(item.step)} &mdash; ${escapeHtml(item.title)}</h3>
                        <span data-step-icon style="color:${done ? 'var(--md-on-secondary-container)' : 'var(--md-outline)'};flex-shrink:0">${done ? ICONS.checkCircle() : ICONS.circle()}</span>
                      </div>
                      <p class="text-muted" style="margin-top:0.375rem;font-size:0.875rem;line-height:1.6">${escapeHtml(item.description)}</p>
                    </div>
                  </button>
                `;
              }).join('')}

              <div style="padding-top:0.5rem">
                <a href="${escapeHtml(safeHref(DATA.SITE_LINKS.chromeWebStore))}" target="_blank" rel="noopener noreferrer" class="m3-btn btn-primary">
                  Open Chrome Web Store ${ICONS.arrowUpRight()}
                </a>
              </div>
            </div>

            <aside class="install-aside stack-md">
              <div class="md-card info-panel">
                <h2 style="font-size:1.125rem;font-weight:700">Minimum Requirements</h2>
                <ul class="stack-sm" style="margin-top:1rem;font-size:0.875rem">
                  ${DATA.MINIMUM_REQUIREMENTS.map(
                    (req) => `<li style="display:flex;align-items:flex-start;gap:0.625rem" class="text-muted"><span class="text-primary" style="flex-shrink:0;margin-top:2px">${ICONS.checkCircle()}</span><span>${escapeHtml(req)}</span></li>`
                  ).join('')}
                </ul>
              </div>
              <div class="info-panel-accent">
                <h3 style="font-size:1rem;font-weight:700">Mobile &amp; Alternative Browsers</h3>
                <p style="margin-top:0.5rem;font-size:0.875rem;line-height:1.6;opacity:0.92">
                  Installing on Brave or Kiwi Browser for Android uses the exact same Chrome Web Store listing &mdash; no side-loading or manual unpacking required.
                </p>
              </div>
            </aside>
          </div>
        </section>
      </div>
    `;
  }

  function renderChangelogListMarkup() {
    const filtered = filterReleases(DATA.CHANGELOG_RELEASES, state.changelogTag, state.changelogQuery);
    if (filtered.length === 0) {
      return `
        <div class="md-card info-panel" style="text-align:center;padding:2.5rem">
          <p style="font-weight:700">No release notes match this filter</p>
          <button type="button" class="m3-btn btn-primary-sm" data-reset-changelog style="margin-top:1rem">Reset filters</button>
        </div>
      `;
    }

    const tagClass = (tag) => `tag-${String(tag).toLowerCase()}`;
    return filtered
      .map((release) => {
        const isOpen =
          state.changelogQuery.trim().length > 0 ||
          state.changelogTag !== 'All' ||
          state.expandedReleases.includes(release.version);
        return `
          <article class="md-card release-card">
            <button type="button" class="release-trigger" data-toggle-release="${escapeHtml(release.version)}" aria-expanded="${isOpen}">
              <div class="flex-row-wrap">
                <h2 class="font-mono-code" style="font-size:1.125rem;font-weight:700">${escapeHtml(release.version)}</h2>
                <span class="text-muted" style="font-size:0.75rem">${escapeHtml(release.date)}${release.highlight ? ` &middot; ${escapeHtml(release.highlight)}` : ''}</span>
              </div>
              <div style="display:flex;align-items:center;gap:0.75rem;flex-shrink:0">
                <span class="font-mono-code text-muted" style="font-size:0.75rem">${release.items.length} notes</span>
                <span style="display:inline-flex;transition:transform 200ms ease;transform:${isOpen ? 'rotate(180deg)' : 'rotate(0deg)'}">${ICONS.chevronDown()}</span>
              </div>
            </button>
            ${
              isOpen
                ? `<ul class="release-list">${release.items
                    .map(
                      (entry) => `
                        <li class="release-item">
                          <span class="release-tag ${tagClass(entry.tag)}">${escapeHtml(entry.label)}</span>
                          <span class="text-muted" style="line-height:1.6">${escapeHtml(entry.text)}</span>
                        </li>
                      `
                    )
                    .join('')}</ul>`
                : ''
            }
          </article>
        `;
      })
      .join('');
  }

  function renderChangelogView() {
    const tags = ['All', 'New', 'Update', 'Fixed', 'Removed'];
    return `
      <div class="page-view">
        <section class="page-hero-soft">
          <div class="container page-hero-inner">
            <div style="max-width:42rem">
              <p class="page-eyebrow">Release History &middot; ${DATA.CHANGELOG_RELEASES.length} Releases Tracked</p>
              <h1 class="page-title">Release Changelog</h1>
              <p class="page-subtitle">Track every enhancement, Salesforce API upgrade, Cosmos theme update, and bug fix from v1.3.4 through v1.4.9.</p>
            </div>
            <div class="page-hero-badge">${renderNotoBadge('lightning', 'tertiary', 'xl', 'circle')}</div>
          </div>
        </section>

        <section class="container-narrow section-pad">
          <div class="changelog-controls">
            <div role="tablist" aria-label="Filter releases by change type" class="tag-tab-group" id="changelog-tag-tabs">
              ${tags
                .map(
                  (t) =>
                    `<button type="button" role="tab" aria-selected="${state.changelogTag === t}" class="tag-tab${state.changelogTag === t ? ' is-active' : ''}" data-changelog-tag="${t}">${t}</button>`
                )
                .join('')}
            </div>

            <div class="search-wrap" style="max-width:16rem">
              <label for="changelog-search" class="sr-only">Search changelog</label>
              <span class="search-icon">${ICONS.search()}</span>
              <input id="changelog-search" type="search" class="search-input" style="height:2.5rem" value="${escapeHtml(state.changelogQuery)}" placeholder="Search versions or notes..." autocomplete="off" />
              <button type="button" id="changelog-search-clear" class="search-clear" aria-label="Clear changelog search"${state.changelogQuery ? '' : ' hidden'}>${ICONS.x(14)}</button>
            </div>
          </div>

          <div id="changelog-list-mount" class="stack-sm" style="margin-top:2rem">
            ${renderChangelogListMarkup()}
          </div>
        </section>
      </div>
    `;
  }

  function renderArticleFormArea() {
    const f = state.articleForm;
    if (f.submitted) {
      const mailto = buildSafeMailto(
        DATA.SITE_LINKS.contactEmail,
        `Article Submission: ${stripControlChars(f.title)}`,
        `Title: ${stripControlChars(f.title)}\nURL: ${stripControlChars(f.url)}\nFrom: ${stripControlChars(f.email)}`
      );
      return `
        <div class="info-panel" style="background:var(--md-secondary-container);color:var(--md-on-secondary-container)">
          <div style="display:flex;align-items:center;gap:0.5rem;font-family:var(--font-display);font-weight:700">
            ${ICONS.checkCircle()} Submission prepared
          </div>
          <p style="margin-top:0.5rem;font-size:0.875rem;line-height:1.6">
            Thanks for sharing <strong>${escapeHtml(f.title)}</strong>. Click below to send it directly to the maintainer via your email app, or submit another link.
          </p>
          <div class="flex-row-wrap" style="margin-top:1rem">
            <a href="${escapeHtml(safeHref(mailto))}" class="m3-btn btn-primary-sm">Send via Email ${ICONS.arrowUpRight()}</a>
            <button type="button" class="m3-btn btn-secondary" style="height:2.35rem;font-size:0.75rem" data-reset-article-form>Submit another</button>
          </div>
        </div>
      `;
    }

    return `
      <form id="article-submit-form" novalidate class="stack-md" style="gap:1rem">
        <div class="form-field">
          <label for="article-title" class="form-label">Article or Video Title</label>
          <input id="article-title" type="text" maxlength="120" class="form-input" value="${escapeHtml(f.title)}" placeholder="e.g. How I debug Flows faster with Salesforce Revamp" />
          ${f.errors.title ? `<p class="form-error">${escapeHtml(f.errors.title)}</p>` : ''}
        </div>
        <div class="grid-2" style="gap:1rem">
          <div class="form-field">
            <label for="article-url" class="form-label">Link URL</label>
            <input id="article-url" type="url" maxlength="500" class="form-input" value="${escapeHtml(f.url)}" placeholder="https://..." />
            ${f.errors.url ? `<p class="form-error">${escapeHtml(f.errors.url)}</p>` : ''}
          </div>
          <div class="form-field">
            <label for="article-email" class="form-label">Your Email</label>
            <input id="article-email" type="email" maxlength="254" class="form-input" value="${escapeHtml(f.email)}" placeholder="you@example.com" />
            ${f.errors.email ? `<p class="form-error">${escapeHtml(f.errors.email)}</p>` : ''}
          </div>
        </div>
        <div>
          <button type="submit" class="m3-btn btn-primary" style="height:2.75rem">Prepare Submission</button>
        </div>
      </form>
    `;
  }

  function renderArticlesView() {
    const blogs = DATA.ARTICLES_RESOURCES.filter((a) => a.type !== 'YouTube');
    const videos = DATA.ARTICLES_RESOURCES.filter((a) => a.type === 'YouTube');

    return `
      <div class="page-view">
        <section class="page-hero-soft">
          <div class="container page-hero-inner">
            <div style="max-width:42rem">
              <p class="page-eyebrow">Community Resources</p>
              <h1 class="page-title">Articles &amp; Videos</h1>
              <p class="page-subtitle">A curated collection of blog posts, LinkedIn features, and YouTube walkthroughs about Salesforce Revamp from across the community.</p>
            </div>
            <div class="page-hero-badge">${renderNotoBadge('palette', 'coral', 'xl', 'squircle')}</div>
          </div>
        </section>

        <section class="container section-pad stack-lg">
          <div>
            <div style="display:flex;align-items:baseline;justify-content:space-between;border-bottom:1px solid var(--md-outline-subtle);padding-bottom:1rem">
              <h2 style="font-size:1.5rem;font-weight:700">Blog Posts &amp; Features</h2>
              <span class="font-mono-code text-muted" style="font-size:0.75rem">${blogs.length} items</span>
            </div>
            <div class="grid-2" style="margin-top:1.5rem">
              ${blogs
                .map(
                  (a) => `
                    <a href="${escapeHtml(safeHref(a.url))}" target="_blank" rel="noopener noreferrer" class="md-card article-card">
                      <div>
                        <div style="display:flex;justify-content:space-between;font-size:0.75rem" class="text-muted">
                          <span>${escapeHtml(a.type)}</span>${ICONS.arrowUpRight()}
                        </div>
                        <h3 style="margin-top:0.75rem;font-size:1.125rem;font-weight:700">${escapeHtml(a.title)}</h3>
                        <p class="text-muted" style="margin-top:0.5rem;font-size:0.875rem;line-height:1.6">${escapeHtml(a.summary)}</p>
                      </div>
                      <div style="margin-top:1.25rem;display:flex;align-items:center;gap:0.625rem;font-size:0.75rem;font-weight:600">
                        <span class="avatar-squircle-sm" style="width:1.75rem;height:1.75rem;border-radius:9999px;background:var(--md-primary-container);color:var(--md-on-primary-container)">${escapeHtml(a.initials)}</span>
                        <span>${escapeHtml(a.author)}</span>
                      </div>
                    </a>
                  `
                )
                .join('')}
            </div>
          </div>

          <div>
            <div style="display:flex;align-items:baseline;justify-content:space-between;border-bottom:1px solid var(--md-outline-subtle);padding-bottom:1rem">
              <h2 style="font-size:1.5rem;font-weight:700">Videos</h2>
              <span class="font-mono-code text-muted" style="font-size:0.75rem">${videos.length + 1} items</span>
            </div>
            <div class="grid-2" style="margin-top:1.5rem">
              <a href="${escapeHtml(safeHref(DATA.CWS_DETAILS.demoVideoUrl))}" target="_blank" rel="noopener noreferrer" class="md-card article-card" style="padding:0;overflow:hidden">
                <div class="video-thumb-wrap">
                  <img src="${escapeHtml(DATA.CWS_DETAILS.demoVideoThumb)}" alt="Official Salesforce Revamp Chrome Web Store demo video" loading="lazy" decoding="async" referrerpolicy="no-referrer" />
                  <span class="video-play-overlay">${ICONS.playCircle(56)}</span>
                </div>
                <div style="padding:1.5rem;display:flex;flex-direction:column;justify-content:space-between;flex:1">
                  <div>
                    <p style="font-size:0.75rem;font-weight:600;color:var(--md-primary)">Official Demo &middot; Chrome Web Store</p>
                    <h3 style="margin-top:0.375rem;font-size:1.125rem;font-weight:700">Salesforce Revamp Official Walkthrough</h3>
                    <p class="text-muted" style="margin-top:0.5rem;font-size:0.875rem;line-height:1.55">See Setup Tabs, Field API Names, Object Explorer, and developer shortcuts inside a live Salesforce Lightning org.</p>
                  </div>
                  <span style="margin-top:1rem;display:inline-flex;align-items:center;gap:0.25rem;font-size:0.75rem;font-weight:600;color:var(--md-primary)">Watch on YouTube ${ICONS.arrowUpRight()}</span>
                </div>
              </a>

              ${videos
                .map(
                  (v) => `
                    <a href="${escapeHtml(safeHref(v.url))}" target="_blank" rel="noopener noreferrer" class="md-card article-card" style="padding:2rem;gap:1.5rem">
                      <div>
                        <div style="width:4rem;height:4rem;border-radius:20px;background:var(--md-coral-container);color:var(--md-on-coral-container);display:flex;align-items:center;justify-content:center">${ICONS.playCircle(32)}</div>
                        <p class="text-muted" style="margin-top:1.25rem;font-size:0.75rem;font-weight:500">${escapeHtml(v.type)} &middot; ${escapeHtml(v.author)}</p>
                        <h3 style="margin-top:0.375rem;font-size:1.25rem;font-weight:700">${escapeHtml(v.title)}</h3>
                        <p class="text-muted" style="margin-top:0.5rem;font-size:0.875rem;line-height:1.55">${escapeHtml(v.summary)}</p>
                      </div>
                      <span style="display:inline-flex;align-items:center;gap:0.25rem;font-size:0.75rem;font-weight:600;color:var(--md-primary)">Watch on YouTube ${ICONS.arrowUpRight()}</span>
                    </a>
                  `
                )
                .join('')}
            </div>
          </div>

          <div class="md-card-elevated final-cta-card">
            <div class="form-grid">
              <div class="form-left">
                <h2 style="font-size:1.5rem;font-weight:700">Written about Salesforce Revamp?</h2>
                <p class="text-muted" style="margin-top:0.75rem;font-size:0.875rem;line-height:1.6">
                  Share a blog post, YouTube video, or LinkedIn guide and we will review it for the community page.
                </p>
                <a href="${escapeHtml(safeHref(DATA.SITE_LINKS.submitArticleMailto))}" class="inline-link" style="display:inline-flex;align-items:center;gap:0.375rem;margin-top:1.25rem;font-size:0.875rem">
                  Or email ${escapeHtml(DATA.SITE_LINKS.contactEmail)} ${ICONS.arrowUpRight()}
                </a>
              </div>
              <div class="form-right" id="article-form-mount">${renderArticleFormArea()}</div>
            </div>
          </div>
        </section>
      </div>
    `;
  }

  function renderSecurityView() {
    const cws = DATA.CWS_DETAILS;
    return `
      <div class="page-view">
        <section class="page-hero-soft">
          <div class="container page-hero-inner">
            <div style="max-width:42rem">
              <p class="page-eyebrow">Local-First Architecture</p>
              <h1 class="page-title">Security &amp; Trust</h1>
              <p class="page-subtitle">Salesforce Revamp runs entirely inside your browser session with zero external data collection, minimal scopes, and verified Chrome Web Store updates.</p>
            </div>
            <div class="page-hero-badge">${renderNotoBadge('shield', 'secondary', 'xl', 'circle')}</div>
          </div>
        </section>

        <section class="container section-pad stack-lg">
          ${DATA.SECURITY_SECTIONS.map(
            (sec, sIdx) => `
              <div>
                <div style="max-width:36rem">
                  <p class="font-mono-code text-primary" style="font-size:0.75rem;font-weight:600">0${sIdx + 1}. ${escapeHtml(sec.title)}</p>
                  <p class="text-muted" style="margin-top:0.5rem;font-size:1rem">${escapeHtml(sec.subtitle)}</p>
                </div>
                <div class="grid-3" style="margin-top:1.75rem">
                  ${sec.items
                    .map((item) =>
                      renderTiltCard(
                        `
                        ${renderNotoBadge(item.iconKey, 'secondary', 'md', 'squircle')}
                        <h2 style="margin-top:1.25rem;font-size:1.125rem;font-weight:700">${escapeHtml(item.title)}</h2>
                        <p class="text-muted" style="margin-top:0.5rem;font-size:0.875rem;line-height:1.6">${escapeHtml(item.description)}</p>
                        `,
                        'info-panel'
                      )
                    )
                    .join('')}
                </div>
              </div>
            `
          ).join('')}

          <div class="md-card-elevated final-cta-card stack-md">
            <div class="section-header-row" style="border-bottom:1px solid var(--md-outline-subtle);padding-bottom:1.25rem">
              <div>
                <p style="font-size:0.75rem;font-weight:600;color:var(--md-primary)">Chrome Web Store Disclosures &middot; ${escapeHtml(cws.publisher)}</p>
                <h2 style="margin-top:0.25rem;font-size:1.25rem;font-weight:700">The developer discloses that it will not collect or use your data</h2>
              </div>
              <p class="font-mono-code text-muted" style="font-size:0.75rem;flex-shrink:0">v${escapeHtml(cws.version)} &middot; ${escapeHtml(cws.size)} &middot; ${escapeHtml(cws.language)}</p>
            </div>
            <ul class="grid-3" style="gap:0.75rem;font-size:0.875rem">
              ${DATA.CWS_PRIVACY_DECLARATIONS.map(
                (decl) =>
                  `<li class="df-subtile" style="border-radius:1rem;padding:1rem;display:flex;align-items:flex-start;gap:0.625rem"><span class="text-primary" style="flex-shrink:0;margin-top:2px">${ICONS.shieldCheck()}</span><span class="text-muted">${escapeHtml(decl)}</span></li>`
              ).join('')}
            </ul>
            <div class="section-header-row">
              <p class="text-muted" style="font-size:0.875rem">
                Updated ${escapeHtml(cws.updated)} &middot; ${escapeHtml(cws.category)} &middot; Review every requested scope directly on the official Chrome Web Store before installing.
              </p>
              <a href="${escapeHtml(safeHref(DATA.SITE_LINKS.chromeWebStore))}" target="_blank" rel="noopener noreferrer" class="m3-btn btn-primary" style="height:2.75rem">
                View Store Listing ${ICONS.arrowUpRight()}
              </a>
            </div>
          </div>
        </section>
      </div>
    `;
  }

  function renderCompanyLogo(key) {
    if (key === 'salesforce') {
      return `<svg class="cert-company-logo" viewBox="0 0 64 44" fill="none" aria-hidden="true"><path d="M26.6 7.8c2.6-2.7 6.3-4.4 10.4-4.4 6.1 0 11.4 3.7 13.5 9.1 1.3-.5 2.7-.8 4.2-.8 5.9 0 10.7 4.7 10.7 10.5 0 5.8-4.8 10.5-10.7 10.5-.9 0-1.7-.1-2.5-.3-1.8 4.3-6.1 7.3-11.1 7.3-2.5 0-4.9-.8-6.8-2.1-1.9 2.4-4.9 3.9-8.2 3.9-4.5 0-8.4-2.8-9.8-6.8-.9.2-1.9.3-2.9.3-6.6 0-12-5.2-12-11.6 0-5.1 3.4-9.5 8.1-11.1-.1-.7-.2-1.4-.2-2.1C9.3 13.8 14.3 9 20.5 9c2.2 0 4.3.6 6.1 1.7V7.8Z" fill="#00A1E0"/><text x="33" y="29" text-anchor="middle" fill="#fff" font-family="Plus Jakarta Sans, sans-serif" font-size="14" font-weight="800" letter-spacing="-0.5">sf</text></svg>`;
    }
    if (key === 'copado') {
      return `<svg class="cert-company-logo" viewBox="0 0 44 44" fill="none" aria-hidden="true"><rect width="44" height="44" rx="12" fill="#0F4C81"/><path d="M29 14.5a10 10 0 1 0 0 15" stroke="#00D4AA" stroke-width="4.5" stroke-linecap="round"/><circle cx="29.5" cy="22" r="3.2" fill="#fff"/></svg>`;
    }
    if (key === 'canva') {
      return `<svg class="cert-company-logo" viewBox="0 0 44 44" fill="none" aria-hidden="true"><defs><linearGradient id="canvaGrad" x1="0" y1="0" x2="44" y2="44" gradientUnits="userSpaceOnUse"><stop stop-color="#00C4CC"/><stop offset="1" stop-color="#7D2AE8"/></linearGradient></defs><circle cx="22" cy="22" r="22" fill="url(#canvaGrad)"/><text x="22" y="27.5" text-anchor="middle" fill="#fff" font-family="Plus Jakarta Sans, sans-serif" font-size="14" font-weight="800" font-style="italic">C</text></svg>`;
    }
    if (key === 'anthropic') {
      return `<svg class="cert-company-logo" viewBox="0 0 44 44" fill="none" aria-hidden="true"><rect width="44" height="44" rx="12" fill="#191919"/><path d="M18.6 12h-4.1l-6 20h4.1l1.2-4.3h5.5l1.2 4.3h4.1l-6-20Zm-3.6 12.2 1.6-5.9 1.6 5.9H15ZM26 12h3.9l5.6 20h-4l-5.5-20Z" fill="#D97757"/></svg>`;
    }
    if (key === 'udemy') {
      return `<svg class="cert-company-logo" viewBox="0 0 44 44" fill="none" aria-hidden="true"><rect width="44" height="44" rx="12" fill="#A435F0"/><path d="m14.5 17 7.5-4.4 7.5 4.4v3.4l-7.5-4.3-7.5 4.3V17Z" fill="#fff"/><path d="M16.5 21.5v5.1c0 3.2 2.4 5.4 5.5 5.4s5.5-2.2 5.5-5.4v-5.1h-3.6v4.9c0 1.4-.8 2.2-1.9 2.2s-1.9-.8-1.9-2.2v-4.9h-3.6Z" fill="#fff"/></svg>`;
    }
    if (key === 'gearset') {
      return `<svg class="cert-company-logo" viewBox="0 0 44 44" fill="none" aria-hidden="true"><rect width="44" height="44" rx="12" fill="#0B5CAD"/><circle cx="22" cy="22" r="9" stroke="#fff" stroke-width="3.6"/><circle cx="22" cy="22" r="3" fill="#4ADE80"/><path d="M22 9v4M22 31v4M9 22h4M31 22h4" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/></svg>`;
    }
    if (key === 'apexhours') {
      return `<svg class="cert-company-logo" viewBox="0 0 44 44" fill="none" aria-hidden="true"><rect width="44" height="44" rx="12" fill="#FF6B00"/><text x="22" y="27.5" text-anchor="middle" fill="#fff" font-family="Plus Jakarta Sans, sans-serif" font-size="15" font-weight="800" letter-spacing="-0.6">AH</text></svg>`;
    }
    if (key === 'simplilearn') {
      return `<svg class="cert-company-logo" viewBox="0 0 44 44" fill="none" aria-hidden="true"><rect width="44" height="44" rx="12" fill="#1D4ED8"/><text x="22" y="27.5" text-anchor="middle" fill="#fff" font-family="Plus Jakarta Sans, sans-serif" font-size="14" font-weight="800">SL</text><rect x="11" y="31.5" width="22" height="3" rx="1.5" fill="#FACC15"/></svg>`;
    }
    if (key === 'cisco') {
      return `<svg class="cert-company-logo" viewBox="0 0 44 44" fill="none" aria-hidden="true"><rect width="44" height="44" rx="12" fill="#049FD9"/><path d="M10 21v5M14.8 18v8M19.6 15v13M24.4 18v8M29.2 15v13M34 21v5" stroke="#fff" stroke-width="2.8" stroke-linecap="round"/></svg>`;
    }
    if (key === 'goi') {
      return `<svg class="cert-company-logo" viewBox="0 0 44 44" fill="none" aria-hidden="true"><rect width="44" height="14.7" fill="#FF9933"/><rect y="14.7" width="44" height="14.6" fill="#FFFFFF"/><rect y="29.3" width="44" height="14.7" fill="#138808"/><circle cx="22" cy="22" r="5" stroke="#000080" stroke-width="1.8" fill="none"/><circle cx="22" cy="22" r="1.4" fill="#000080"/></svg>`;
    }
    return ICONS.award();
  }

  function renderAboutView() {
    const c = DATA.ABOUT_CREATOR;
    const mapPinIcon = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`;
    const codeIcon = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`;
    const githubIcon = `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"/></svg>`;
    const channelBadgeColor = (id) => {
      const map = {
        linkedin: 'ch-linkedin',
        trailhead: 'ch-trailhead',
        youtube: 'ch-youtube',
        blog: 'ch-blog',
        twitter: 'ch-twitter',
        instagram: 'ch-instagram',
        github: 'ch-github',
      };
      return map[id] || 'ch-linkedin';
    };

    const certGroups = c.certificationGroups || [];
    const totalCerts = certGroups.reduce((sum, g) => sum + g.items.length, 0);
    const projects = c.personalProjects || [];

    return `
      <div class="page-view about-page">
        <section class="about-hero-section">
          <div class="container">
            <div class="about-hero-card reveal">
              <div class="about-hero-orb about-hero-orb-a" aria-hidden="true"></div>
              <div class="about-hero-orb about-hero-orb-b" aria-hidden="true"></div>

              <div class="about-hero-grid">
                <div class="about-hero-copy">
                  <div class="about-eyebrow-pill">
                    <span class="about-eyebrow-dot" aria-hidden="true"></span>
                    <span>Creator &middot; Salesforce Revamp &amp; Salesforce Saga</span>
                  </div>

                  <h1 class="about-name">${escapeHtml(c.name)}</h1>
                  <p class="about-headline">${escapeHtml(c.headline)}</p>
                  <p class="about-summary">${escapeHtml(c.summary)}</p>

                  <div class="about-meta-row" aria-label="Creator profile highlights">
                    <span class="about-meta-chip">${mapPinIcon} ${escapeHtml(c.location)}</span>
                    <span class="about-meta-chip about-meta-chip-accent">${ICONS.sparkles()} ${escapeHtml(c.trailheadHighlight)}</span>
                  </div>

                  <div class="about-hero-actions">
                    <a href="${escapeHtml(safeHref(DATA.SITE_LINKS.developerLinkedIn))}" target="_blank" rel="noopener noreferrer" class="m3-btn btn-primary about-cta-btn">
                      Connect on LinkedIn ${ICONS.arrowUpRight()}
                    </a>
                    <a href="${escapeHtml(safeHref(c.githubUrl))}" target="_blank" rel="noopener noreferrer" class="m3-btn btn-secondary about-cta-btn">
                      ${githubIcon} GitHub
                    </a>
                    <a href="mailto:${escapeHtml(DATA.SITE_LINKS.contactEmail)}" title="${escapeHtml(DATA.SITE_LINKS.contactEmail)}" aria-label="Email ${escapeHtml(DATA.SITE_LINKS.contactEmail)}" class="m3-btn btn-secondary about-cta-btn">
                      ${ICONS.mail()} Email Sudeer
                    </a>
                  </div>
                </div>

                <div class="about-portrait-col">
                  <div class="about-portrait-stage" data-about-stage>
                    <div class="about-aura-glow" aria-hidden="true"></div>
                    <div class="about-orbit-track" aria-hidden="true"></div>
                    <div class="about-aura-ring" aria-hidden="true"></div>

                    <div class="about-portrait-frame">
                      <img
                        src="${escapeHtml(safeHref(c.avatar))}"
                        alt="${escapeHtml(c.name)} profile photo"
                        class="about-portrait-img"
                        width="320"
                        height="320"
                        decoding="async"
                        referrerpolicy="no-referrer"
                        data-portrait-fallback
                        data-fallback-src="${escapeHtml(safeHref(c.avatarFallback || './images/sudeer-kamat.png'))}"
                      />
                      <div class="about-initials-fallback" hidden aria-hidden="true">${escapeHtml(c.initials)}</div>
                    </div>

                    <div class="about-float-chip about-float-top" aria-hidden="true">
                      <span class="about-float-icon about-float-icon-cyan">${ICONS.award()}</span>
                      <span>
                        <strong>${totalCerts} Credentials</strong>
                        <small>SF &middot; Copado &middot; AI &middot; More</small>
                      </span>
                    </div>

                    <div class="about-float-chip about-float-bottom-left" aria-hidden="true">
                      <span class="about-float-icon about-float-icon-violet">${ICONS.sparkles()}</span>
                      <span>
                        <strong>Lead Consultant/Manager</strong>
                        <small>ITC Infotech &middot; 11+ yrs</small>
                      </span>
                    </div>

                    <div class="about-float-rocket" aria-hidden="true">
                      ${renderNotoBadge('rocket', 'primary', 'md', 'circle')}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="container about-content-stack">
          <div class="about-metrics-grid reveal">
            ${c.highlights
              .map(
                (h, idx) => `
                  <div class="about-metric-card tilt-card about-metric-${escapeHtml(h.accent || 'primary')}" data-tilt-card data-max-tilt="5" style="transition-delay:${idx * 65}ms">
                    <div class="tilt-sheen" aria-hidden="true"></div>
                    <span class="about-metric-bar" aria-hidden="true"></span>
                    <span class="about-metric-value">${escapeHtml(h.value)}</span>
                    <span class="about-metric-label">${escapeHtml(h.label)}</span>
                  </div>
                `
              )
              .join('')}
          </div>

          <!-- Portfolio Snapshot & Focus -->
          <div class="about-portfolio-grid reveal">
            <div class="info-panel about-glass-panel">
              <div class="about-panel-head about-panel-head-compact">
                <div class="about-panel-title-wrap">
                  <span class="about-panel-icon about-panel-icon-blue">${ICONS.sparkles()}</span>
                  <div>
                    <h2 class="about-panel-title">My Portfolio &amp; Journey</h2>
                    <p class="about-panel-sub">From .NET Developer to self-taught Salesforce Lead Consultant/Manager</p>
                  </div>
                </div>
              </div>
              <ul class="about-portfolio-list">
                ${(c.portfolioPoints || [])
                  .map(
                    (pt) => `
                      <li class="about-portfolio-item">
                        <span class="about-portfolio-arrow" aria-hidden="true">&rarr;</span>
                        <span>${escapeHtml(pt)}</span>
                      </li>
                    `
                  )
                  .join('')}
              </ul>
              <p class="about-story-note">
                <strong>What most people don&rsquo;t know?</strong> I started as a .NET Developer and taught myself Salesforce &mdash; letting me perfect what I do and share practical advice so others can too.
              </p>
            </div>

            <div class="info-panel about-glass-panel">
              <div class="about-panel-head about-panel-head-compact">
                <div class="about-panel-title-wrap">
                  <span class="about-panel-icon about-panel-icon-violet">${codeIcon}</span>
                  <div>
                    <h2 class="about-panel-title">Core Technical Focus</h2>
                    <p class="about-panel-sub">Product engineering, integrations &amp; DevOps</p>
                  </div>
                </div>
              </div>
              <div class="about-focus-chips">
                ${c.focusAreas
                  .map(
                    (area, idx) => `
                      <span class="about-focus-chip" style="--chip-delay:${idx * 50}ms">${escapeHtml(area)}</span>
                    `
                  )
                  .join('')}
              </div>
              <div class="about-trailblazer-bar" style="margin-top:1.25rem" aria-label="Trailblazer and creator milestones">
                <div class="about-tb-item">
                  <strong>17x Ranger</strong>
                  <span>1700+ Trailhead Badges</span>
                </div>
                <div class="about-tb-item">
                  <strong>60x</strong>
                  <span>Superbadges Earned</span>
                </div>
                <div class="about-tb-item">
                  <strong>21K+</strong>
                  <span>Community Followers</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Personal Projects Section -->
          <section class="about-section-block reveal" aria-labelledby="personal-projects-heading">
            <div class="about-section-head">
              <div>
                <p class="section-eyebrow">Side Projects &amp; Tools</p>
                <h2 id="personal-projects-heading" class="about-section-title">Personal Projects</h2>
                <p class="about-section-sub">Browser extensions, developer utilities, learning hubs, and creative apps built for the community.</p>
              </div>
              <span class="about-count-badge">${projects.length} projects</span>
            </div>

            <div class="about-projects-grid">
              ${projects
                .map(
                  (proj) => `
                    <a
                      href="${escapeHtml(safeHref(proj.url))}"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="about-project-card about-project-${escapeHtml(proj.accent || 'blue')}"
                    >
                      <div class="about-project-top">
                        <span class="about-project-category">${escapeHtml(proj.category)}</span>
                        <span class="about-project-arrow" aria-hidden="true">${ICONS.arrowUpRight()}</span>
                      </div>
                      <h3 class="about-project-name">${escapeHtml(proj.name)}</h3>
                      <p class="about-project-desc">${escapeHtml(proj.description)}</p>
                      <span class="about-project-cta">${escapeHtml(proj.cta || 'Visit Project')} ${ICONS.arrowRight()}</span>
                    </a>
                  `
                )
                .join('')}
            </div>
          </section>

          <!-- Certifications Section -->
          <section class="about-section-block reveal" aria-labelledby="certifications-heading">
            <div class="about-section-head">
              <div>
                <p class="section-eyebrow">Verified Credentials</p>
                <h2 id="certifications-heading" class="about-section-title">Certifications</h2>
                <p class="about-section-sub">${totalCerts} credentials across ${certGroups.length} issuers including Salesforce, Copado, Anthropic, Canva, Gearset, Apex Hours, Simplilearn, Cisco, Government of India, and Udemy.</p>
              </div>
              <a
                href="${escapeHtml(safeHref(c.certificationsUrl || DATA.SITE_LINKS.developerLinkedIn))}"
                target="_blank"
                rel="noopener noreferrer"
                class="m3-btn btn-secondary about-cta-btn"
              >
                View on LinkedIn ${ICONS.arrowUpRight()}
              </a>
            </div>

            <div class="about-cert-groups-grid">
              ${certGroups
                .map(
                  (group) => `
                    <article class="info-panel about-glass-panel about-cert-group-card${group.fullWidth ? ' about-cert-group-full' : ''}">
                      <div class="about-cert-group-head">
                        <div class="about-company-logo-box" aria-hidden="true">
                          ${renderCompanyLogo(group.logoKey)}
                        </div>
                        <div class="min-w-0" style="flex:1">
                          <div class="about-cert-group-title-row">
                            <h3 class="about-panel-title">${escapeHtml(group.title)}</h3>
                            <span class="about-count-badge">${group.items.length}</span>
                          </div>
                          <p class="about-panel-sub">${escapeHtml(group.subtitle)}</p>
                        </div>
                      </div>
                      <ul class="about-cert-group-list${group.fullWidth ? ' about-cert-group-list-2col' : ''}">
                        ${group.items
                          .map((entry) => {
                            const certTitle = typeof entry === 'string' ? entry : entry.title;
                            return `
                              <li class="about-eco-item">
                                <span class="about-eco-check about-check-${escapeHtml(group.tone || 'blue')}" aria-hidden="true">${ICONS.check()}</span>
                                <span>${escapeHtml(certTitle)}</span>
                              </li>
                            `;
                          })
                          .join('')}
                      </ul>
                    </article>
                  `
                )
                .join('')}
            </div>
          </section>

          <div class="reveal">
            <div class="about-saga-card">
              <div class="about-saga-top">
                <div class="about-saga-brand">
                  <div class="about-saga-logo-box">
                    <img
                      src="${escapeHtml(safeHref(c.sagaLogo))}"
                      alt="SFDC SAGA logo"
                      class="about-saga-logo"
                      width="76"
                      height="76"
                      decoding="async"
                    />
                  </div>
                  <div class="about-saga-copy">
                    <p class="about-saga-eyebrow">Community &amp; Learning &middot; Salesforce Saga</p>
                    <h2 class="about-saga-title">Connect with Sudeer &amp; SFDC SAGA</h2>
                    <p class="about-saga-desc">
                      Tutorials, Apex &amp; LWC walkthroughs, release highlights, open-source experiments, and everyday productivity tips across the Salesforce ecosystem.
                    </p>
                  </div>
                </div>
                <a href="${escapeHtml(safeHref(DATA.SITE_LINKS.developerLinkedIn))}" target="_blank" rel="noopener noreferrer" class="m3-btn btn-primary about-saga-btn">
                  Say Hello ${ICONS.arrowRight()}
                </a>
              </div>

              <div class="about-channels-grid about-channels-grid-7">
                ${c.channels
                  .map(
                    (ch) => `
                      <a href="${escapeHtml(safeHref(ch.url))}" target="_blank" rel="noopener noreferrer" class="about-channel-card">
                        <div class="about-channel-top">
                          <span class="about-channel-badge ${channelBadgeColor(ch.id)}" aria-hidden="true">${escapeHtml(ch.badge || ch.label.slice(0, 2))}</span>
                          <span class="about-channel-arrow">${ICONS.arrowUpRight()}</span>
                        </div>
                        <div class="about-channel-meta">
                          <span class="about-channel-label">${escapeHtml(ch.label)}</span>
                          <span class="about-channel-detail truncate">${escapeHtml(ch.detail)}</span>
                        </div>
                      </a>
                    `
                  )
                  .join('')}
              </div>
            </div>
          </div>
        </section>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
   * 9. Command Palette (Ctrl/Cmd + K)
   * ------------------------------------------------------------------------ */
  function buildCommands() {
    const pages = [
      { id: 'page-home', label: 'Home', subtitle: 'Animated hero & physics stage', group: 'Pages', iconKey: 'rocket', run: () => navigate('home') },
      { id: 'page-features', label: 'Features', subtitle: `Browse all ${DATA.ALL_FEATURES.length} features`, group: 'Pages', iconKey: 'puzzle', run: () => navigate('features') },
      { id: 'page-install', label: 'Installation Guide', subtitle: '4-step setup checklist', group: 'Pages', iconKey: 'lightning', run: () => navigate('installation') },
      { id: 'page-changelog', label: 'Release Changelog', subtitle: 'v1.3.4 through v1.4.9', group: 'Pages', iconKey: 'magnifier', run: () => navigate('changelog') },
      { id: 'page-articles', label: 'Articles & Videos', subtitle: 'Community guides & walkthroughs', group: 'Pages', iconKey: 'palette', run: () => navigate('articles') },
      { id: 'page-security', label: 'Security & Trust', subtitle: 'Local-first privacy model', group: 'Pages', iconKey: 'shield', run: () => navigate('security') },
      { id: 'page-about', label: 'About Us', subtitle: 'Sudeer Kamat, certifications & SFDC SAGA', group: 'Pages', iconKey: 'rocket', run: () => navigate('about') },
    ];
    const themes = [
      {
        id: 'toggle-theme',
        label: state.theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode',
        subtitle: 'Toggle light and dark appearance across the site',
        group: 'Appearance',
        keywords: ['theme', 'dark', 'light', 'mode', 'color'],
        iconKey: 'palette',
        run: () => toggleTheme(),
      },
    ];
    const features = DATA.ALL_FEATURES.map((f) => ({
      id: `feat-${f.id}`,
      label: f.title,
      subtitle: `${f.category} — ${f.description}`,
      group: 'Features',
      keywords: f.keywords,
      iconKey: f.iconKey,
      run: () => navigate('features'),
    }));
    const releases = DATA.CHANGELOG_RELEASES.slice(0, 6).map((r) => ({
      id: `rel-${r.version}`,
      label: `${r.version} (${r.date})`,
      subtitle: r.items[0]?.text || 'Release notes',
      group: 'Releases',
      keywords: ['changelog', 'version', ...r.items.map((i) => i.text)],
      iconKey: 'lightning',
      run: () => navigate('changelog'),
    }));
    return [...pages, ...themes, ...features, ...releases];
  }

  function renderPaletteResults() {
    const listEl = document.getElementById('palette-results');
    if (!listEl) return;
    const filtered = filterCommands(buildCommands(), state.paletteQuery).slice(0, 12);
    if (filtered.length === 0) {
      listEl.innerHTML = `<div style="padding:2.5rem;text-align:center;font-size:0.875rem" class="text-muted">No matches for &ldquo;${escapeHtml(state.paletteQuery)}&rdquo;.</div>`;
      return;
    }
    listEl.innerHTML = `<ul role="listbox" class="stack-sm" style="gap:0.25rem">${filtered
      .map(
        (item, idx) => `
          <li>
            <button type="button" role="option" aria-selected="${idx === state.paletteIndex}" class="palette-item${idx === state.paletteIndex ? ' is-selected' : ''}" data-palette-run="${idx}">
              <span class="palette-icon-box">${renderNotoIcon(item.iconKey || 'rocket', 24)}</span>
              <span class="min-w-0" style="flex:1">
                <span style="display:block;font-size:0.875rem;font-weight:600" class="truncate">${escapeHtml(item.label)}</span>
                <span style="display:block;font-size:0.75rem;opacity:0.75" class="truncate">${escapeHtml(item.subtitle)}</span>
              </span>
              <span style="font-size:0.6875rem;opacity:0.6;flex-shrink:0">${escapeHtml(item.group)}</span>
              <span style="opacity:0.6;flex-shrink:0">${ICONS.arrowRight()}</span>
            </button>
          </li>
        `
      )
      .join('')}</ul>`;
  }

  function openPalette() {
    const modal = document.getElementById('command-palette');
    if (!modal) return;
    state.paletteOpen = true;
    state.paletteQuery = '';
    state.paletteIndex = 0;
    modal.hidden = false;
    modal.innerHTML = `
      <div class="md-card-elevated palette-dialog" data-palette-inner>
        <div class="palette-input-row">
          <span class="text-primary" style="flex-shrink:0">${ICONS.search()}</span>
          <input id="palette-search-input" type="text" class="palette-input" placeholder="Jump to a feature, page, release, or Material You theme..." autocomplete="off" />
          <button type="button" class="mobile-menu-btn" style="width:2rem;height:2rem" data-close-palette aria-label="Close quick search">${ICONS.x(16)}</button>
        </div>
        <div id="palette-results" class="palette-results"></div>
        <div class="palette-footer">
          <span>Use &uarr; &darr; to navigate &middot; Enter to open</span>
          <span>Esc to close</span>
        </div>
      </div>
    `;
    renderPaletteResults();
    const input = document.getElementById('palette-search-input');
    if (input) window.setTimeout(() => input.focus(), 20);
  }

  function closePalette() {
    const modal = document.getElementById('command-palette');
    if (!modal) return;
    state.paletteOpen = false;
    modal.hidden = true;
    modal.innerHTML = '';
  }

  /* ------------------------------------------------------------------------
   * 10. Feature Preview Lightbox Modal
   * ------------------------------------------------------------------------ */
  function renderLightbox() {
    const modal = document.getElementById('lightbox-modal');
    if (!modal) return;
    const lb = state.lightbox;
    if (!lb.open || !lb.slides[lb.index]) {
      modal.hidden = true;
      modal.innerHTML = '';
      document.body.style.overflow = prevBodyOverflow;
      return;
    }

    const current = lb.slides[lb.index];
    modal.hidden = false;
    modal.setAttribute('aria-label', `Feature preview: ${current.title}`);

    modal.innerHTML = `
      <div class="lightbox-topbar" data-lightbox-stop>
        <div class="min-w-0">
          <div class="font-mono-code" style="font-size:0.75rem;color:rgba(255,255,255,0.75)">
            ${lb.index + 1} / ${lb.slides.length}${current.meta ? ` &middot; ${escapeHtml(current.meta)}` : ''}
          </div>
          <h2 class="truncate" style="font-size:0.95rem;font-weight:700;color:#fff">${escapeHtml(current.title)}</h2>
        </div>
        <div style="display:flex;align-items:center;gap:0.5rem;flex-shrink:0">
          <button type="button" class="lightbox-icon-btn" data-lightbox-zoom aria-label="${lb.zoomed ? 'Fit image to screen' : 'Zoom in image'}">
            ${lb.zoomed ? ICONS.minimize(16) : ICONS.maximize(16)}
          </button>
          <a href="${escapeHtml(safeHref(DATA.SITE_LINKS.chromeWebStore))}" target="_blank" rel="noopener noreferrer" class="m3-btn btn-secondary header-cta" style="height:2.25rem;padding-inline:0.875rem;font-size:0.75rem">
            Install ${ICONS.externalLink()}
          </a>
          <button type="button" class="lightbox-icon-btn" data-lightbox-close aria-label="Close preview">${ICONS.x(18)}</button>
        </div>
      </div>

      <div class="lightbox-stage" data-lightbox-stop>
        ${lb.slides.length > 1 ? `<button type="button" class="lightbox-nav-btn lightbox-prev" data-lightbox-prev aria-label="Previous feature">${ICONS.chevronLeft()}</button>` : ''}
        <div class="lightbox-img-wrap${lb.zoomed ? ' is-zoomed' : ''}">
          <img src="${escapeHtml(current.image)}" alt="${escapeHtml(current.title)}" class="lightbox-img" data-lightbox-zoom referrerpolicy="no-referrer" />
        </div>
        ${lb.slides.length > 1 ? `<button type="button" class="lightbox-nav-btn lightbox-next" data-lightbox-next aria-label="Next feature">${ICONS.chevronRight()}</button>` : ''}
      </div>

      <div class="lightbox-bottom" data-lightbox-stop>
        <p class="lightbox-caption">${escapeHtml(current.description)}</p>
        ${
          lb.slides.length > 1
            ? `<div class="lightbox-thumbs">${lb.slides
                .map(
                  (s, i) => `
                    <button type="button" class="lightbox-thumb${i === lb.index ? ' is-active' : ''}" data-lightbox-go="${i}" aria-label="View feature: ${escapeHtml(s.title)}">
                      <img src="${escapeHtml(s.image)}" alt="" referrerpolicy="no-referrer" />
                    </button>
                  `
                )
                .join('')}</div>`
            : ''
        }
      </div>
    `;
  }

  function openLightbox(slides, index) {
    if (!slides || !slides.length) return;
    prevBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    state.lightbox = { open: true, slides, index, zoomed: false };
    renderLightbox();
  }

  function closeLightbox() {
    state.lightbox.open = false;
    state.lightbox.zoomed = false;
    renderLightbox();
  }

  /* ------------------------------------------------------------------------
   * 11. Page Mounting, Reveal Observer, Hero Stage & Sticky Deck Depth Engine
   * ------------------------------------------------------------------------ */
  function attachImageFallbacks() {
    document.querySelectorAll('img[data-noto-fallback]').forEach((img) => {
      img.addEventListener(
        'error',
        () => {
          const span = document.createElement('span');
          span.setAttribute('role', 'img');
          span.style.fontSize = `${Math.round((Number(img.getAttribute('width')) || 40) * 0.6)}px`;
          span.style.lineHeight = '1';
          span.textContent = img.getAttribute('data-noto-fallback') || '🚀';
          img.replaceWith(span);
        },
        { once: true }
      );
    });
  }

  function setupRevealObserver() {
    if (activeRevealObserver) {
      activeRevealObserver.disconnect();
      activeRevealObserver = null;
    }
    const targets = document.querySelectorAll('.reveal');
    if (!targets.length) return;
    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    activeRevealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            activeRevealObserver.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -40px 0px', threshold: 0.08 }
    );
    targets.forEach((el) => activeRevealObserver.observe(el));
  }

  function setupHeroLogoStage() {
    const stage = document.getElementById('hero-logo-stage');
    const logoBtn = document.getElementById('hero-logo-btn');
    if (!stage || !logoBtn) return;

    const badges = Array.from(stage.querySelectorAll('[data-stage-badge]'));
    let boostTimer = 0;
    let isBoosting = false;
    let rx = 0;
    let ry = 0;

    const applyLogoTransform = () => {
      const y = isBoosting ? '-28px' : '0px';
      const sc = isBoosting ? '1.07' : '1';
      logoBtn.style.transform = `rotateX(${rx.toFixed(1)}deg) rotateY(${ry.toFixed(1)}deg) translateY(${y}) scale(${sc})`;
      logoBtn.classList.toggle('is-boosting', isBoosting);
    };

    stage.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const rect = stage.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      rx = -ny * 18;
      ry = nx * 22;
      const px = nx * 24;
      const py = ny * 18;
      applyLogoTransform();
      const mobileScale = window.innerWidth < 640 ? 0.75 : 1;
      badges.forEach((b) => {
        const [mx, my, rot] = b.getAttribute('data-stage-badge').split(',').map(Number);
        b.style.transform = `translate3d(${(px * mx).toFixed(1)}px, ${(py * my).toFixed(1)}px, 40px) scale(${mobileScale}) rotate(${rot}deg)`;
      });
    });

    stage.addEventListener('pointerleave', () => {
      rx = 0;
      ry = 0;
      applyLogoTransform();
      badges.forEach((b) => {
        b.style.transform = '';
      });
    });

    logoBtn.addEventListener('click', () => {
      if (isBoosting) return;
      isBoosting = true;
      applyLogoTransform();
      window.clearTimeout(boostTimer);
      boostTimer = window.setTimeout(() => {
        isBoosting = false;
        applyLogoTransform();
      }, 900);
    });
  }

  function setupStickyDeckDepth() {
    if (activeDeckCleanup) {
      activeDeckCleanup();
      activeDeckCleanup = null;
    }
    if (state.page !== 'features' || prefersReducedMotion) return;

    const slots = Array.from(document.querySelectorAll('[data-deck-slot]'));
    const cards = slots.map((s) => s.querySelector('[data-deck-card]'));
    if (!slots.length) return;

    let rafId = 0;
    const update = () => {
      const vw = window.innerWidth || 1440;
      const vh = window.innerHeight || 900;
      const scaleFactor = vw < 640 ? 0.018 : vw < 1024 ? 0.028 : 0.04;
      const liftFactor = vw < 640 ? 4 : vw < 1024 ? 6 : 8;
      const start = vh * 0.85;
      const end = vw < 640 ? 120 : 150;
      for (let i = 0; i < slots.length; i++) {
        const card = cards[i];
        if (!card) continue;
        if (i === slots.length - 1) {
          card.style.transform = '';
          card.classList.remove('is-buried');
          continue;
        }
        const nextRect = slots[i + 1].getBoundingClientRect();
        let d = 0;
        if (nextRect.top <= end) {
          d = 1;
        } else if (nextRect.top < start && nextRect.bottom > -vh) {
          d = Math.min(1, Math.max(0, (start - nextRect.top) / Math.max(start - end, 1)));
        }
        const scale = 1 - d * scaleFactor;
        const lift = -d * liftFactor;
        card.style.transform = `translate3d(0, ${lift.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
        card.classList.toggle('is-buried', d >= 0.98);
      }
      rafId = 0;
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    activeDeckCleanup = () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }

  function renderPage() {
    const main = document.getElementById('main-content');
    if (!main) return;

    switch (state.page) {
      case 'features':
        main.innerHTML = renderFeaturesView();
        break;
      case 'installation':
        main.innerHTML = renderInstallationView();
        break;
      case 'changelog':
        main.innerHTML = renderChangelogView();
        break;
      case 'articles':
        main.innerHTML = renderArticlesView();
        break;
      case 'security':
        main.innerHTML = renderSecurityView();
        break;
      case 'about':
        main.innerHTML = renderAboutView();
        break;
      default:
        main.innerHTML = renderHomeView();
        break;
    }

    attachImageFallbacks();
    setupRevealObserver();
    setupHeroLogoStage();
    setupStickyDeckDepth();
  }

  /* ------------------------------------------------------------------------
   * 12. Dreamforce Aurora Scroll Parallax + Progress Bar + Back-to-Top Ring
   * ------------------------------------------------------------------------ */
  const auroraA = document.getElementById('aurora-a');
  const auroraB = document.getElementById('aurora-b');
  const auroraC = document.getElementById('aurora-c');
  const auroraD = document.getElementById('aurora-d');
  const waveA = document.getElementById('silk-wave-a');
  const waveB = document.getElementById('silk-wave-b');
  const progressBar = document.getElementById('scroll-progress-bar');
  const topBtn = document.getElementById('scroll-to-top');
  const topRing = document.getElementById('scroll-top-progress-ring');
  const RING_CIRC = 2 * Math.PI * 21;

  let scrollRafId = 0;
  function updateScrollEffects() {
    const y = window.scrollY || 0;
    const max = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    const p = Math.min(1, Math.max(0, y / max));

    if (progressBar) progressBar.style.transform = `scaleX(${p.toFixed(4)})`;
    if (topRing) topRing.style.strokeDashoffset = (RING_CIRC * (1 - p)).toFixed(2);
    if (topBtn) topBtn.classList.toggle('is-visible', y > 320);

    if (!prefersReducedMotion) {
      const swingA = Math.sin(p * Math.PI * 2.1) * 140;
      const swingB = Math.cos(p * Math.PI * 1.8) * 155;
      const swingC = Math.sin(p * Math.PI * 1.6 + 1.1) * 130;

      if (auroraA) auroraA.style.transform = `translate3d(${swingA.toFixed(1)}px, ${(p * -150).toFixed(1)}px, 0) scale(${(1 + Math.sin(p * Math.PI) * 0.16).toFixed(3)})`;
      if (auroraB) auroraB.style.transform = `translate3d(${(-swingB).toFixed(1)}px, ${(p * 160 - 40).toFixed(1)}px, 0) scale(${(1.04 + Math.cos(p * Math.PI * 1.4) * 0.14).toFixed(3)})`;
      if (auroraC) auroraC.style.transform = `translate3d(${swingC.toFixed(1)}px, ${(-p * 180).toFixed(1)}px, 0) scale(${(0.98 + p * 0.22).toFixed(3)})`;
      if (auroraD) auroraD.style.transform = `translate3d(${(-swingA * 0.7).toFixed(1)}px, ${(p * -120 + 60).toFixed(1)}px, 0)`;
      if (waveA) waveA.style.transform = `translate3d(${(-8 + p * 16).toFixed(2)}%, ${(Math.sin(p * Math.PI * 2) * 34).toFixed(1)}px, 0) rotate(${(-7 + p * 12).toFixed(2)}deg)`;
      if (waveB) waveB.style.transform = `translate3d(${(9 - p * 18).toFixed(2)}%, ${(Math.cos(p * Math.PI * 1.8) * 38).toFixed(1)}px, 0) rotate(${(6 - p * 11).toFixed(2)}deg)`;
    }

    scrollRafId = 0;
  }

  function onScrollEvent() {
    if (scrollRafId) return;
    scrollRafId = window.requestAnimationFrame(updateScrollEffects);
  }

  /* ------------------------------------------------------------------------
   * 13. Delegated Event Listeners (Clean & Zero Duplicate Handlers)
   * ------------------------------------------------------------------------ */
  function refreshFeaturesDeckOnly() {
    const mount = document.getElementById('features-deck-mount');
    const afterDeck = document.getElementById('features-after-deck');
    const countLabel = document.getElementById('features-count-label');
    const clearBtn = document.getElementById('feature-search-clear');
    if (mount) {
      mount.innerHTML = renderFeaturesDeckMarkup();
      setupStickyDeckDepth();
    }
    if (afterDeck) {
      afterDeck.hidden = !(state.featureCategory === 'All' && state.featureQuery.trim() === '');
    }
    const filteredCount = filterFeatures(DATA.ALL_FEATURES, state.featureCategory, state.featureQuery).length;
    if (countLabel) {
      countLabel.textContent = `Showing ${filteredCount} of ${DATA.ALL_FEATURES.length} features${state.featureCategory !== 'All' ? ` in ${state.featureCategory}` : ''} · Scroll down to stack every card`;
    }
    if (clearBtn) clearBtn.hidden = !state.featureQuery;
    updateScrollEffects();
  }

  function refreshChangelogOnly() {
    const mount = document.getElementById('changelog-list-mount');
    const clearBtn = document.getElementById('changelog-search-clear');
    if (mount) mount.innerHTML = renderChangelogListMarkup();
    if (clearBtn) clearBtn.hidden = !state.changelogQuery;
    updateScrollEffects();
  }

  document.addEventListener('click', (e) => {
    const target = e.target;
    if (!(target instanceof Element)) return;

    const navBtn = target.closest('[data-nav]');
    if (navBtn) {
      navigate(navBtn.getAttribute('data-nav'));
      return;
    }

    if (target.closest('[data-toggle-menu]')) {
      state.menuOpen = !state.menuOpen;
      renderHeader();
      return;
    }

    if (target.closest('[data-scroll-top]') || target.closest('#scroll-to-top')) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (target.closest('[data-toggle-theme]')) {
      toggleTheme();
      return;
    }

    if (target.closest('[data-open-palette]')) {
      openPalette();
      return;
    }

    if (target.closest('[data-close-palette]') || (state.paletteOpen && target.id === 'command-palette')) {
      closePalette();
      return;
    }

    const palItem = target.closest('[data-palette-run]');
    if (palItem) {
      const idx = Number(palItem.getAttribute('data-palette-run'));
      const filtered = filterCommands(buildCommands(), state.paletteQuery).slice(0, 12);
      if (filtered[idx]) {
        closePalette();
        filtered[idx].run();
      }
      return;
    }

    if (target.closest('[data-share-store]')) {
      const btn = document.getElementById('share-store-btn');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(DATA.SITE_LINKS.chromeWebStore)
          .then(() => {
            state.copiedStoreLink = true;
            if (btn) btn.innerHTML = `${ICONS.check()}<span>Copied link</span>`;
            window.setTimeout(() => {
              state.copiedStoreLink = false;
              const liveBtn = document.getElementById('share-store-btn');
              if (liveBtn) liveBtn.innerHTML = `${ICONS.share()}<span>Share</span>`;
            }, 1800);
          })
          .catch(() => {});
      }
      return;
    }

    const homeLb = target.closest('[data-open-home-lightbox]');
    if (homeLb) {
      const idx = Number(homeLb.getAttribute('data-open-home-lightbox'));
      const slides = DATA.KEY_FEATURES_PREVIEW.map((f) => ({
        id: f.id,
        title: f.title,
        description: f.description,
        image: f.image,
        meta: f.meta,
      }));
      openLightbox(slides, idx);
      return;
    }

    const featLb = target.closest('[data-open-feature-lightbox]');
    if (featLb) {
      const idx = Number(featLb.getAttribute('data-open-feature-lightbox'));
      const filtered = filterFeatures(DATA.ALL_FEATURES, state.featureCategory, state.featureQuery);
      const slides = filtered.map((f) => ({
        id: f.id,
        title: f.title,
        description: f.description,
        image: f.image,
        meta: f.category,
      }));
      openLightbox(slides, idx);
      return;
    }

    if (target.closest('[data-lightbox-close]') || (state.lightbox.open && target.id === 'lightbox-modal')) {
      closeLightbox();
      return;
    }

    if (target.closest('[data-lightbox-zoom]')) {
      state.lightbox.zoomed = !state.lightbox.zoomed;
      renderLightbox();
      return;
    }

    if (target.closest('[data-lightbox-prev]')) {
      const len = state.lightbox.slides.length;
      state.lightbox.index = (state.lightbox.index - 1 + len) % len;
      state.lightbox.zoomed = false;
      renderLightbox();
      return;
    }

    if (target.closest('[data-lightbox-next]')) {
      const len = state.lightbox.slides.length;
      state.lightbox.index = (state.lightbox.index + 1) % len;
      state.lightbox.zoomed = false;
      renderLightbox();
      return;
    }

    const lbGo = target.closest('[data-lightbox-go]');
    if (lbGo) {
      state.lightbox.index = Number(lbGo.getAttribute('data-lightbox-go'));
      state.lightbox.zoomed = false;
      renderLightbox();
      return;
    }

    const revFilter = target.closest('[data-review-filter]');
    if (revFilter) {
      state.reviewFilter = revFilter.getAttribute('data-review-filter');
      document.querySelectorAll('[data-review-filter]').forEach((b) => {
        const active = b.getAttribute('data-review-filter') === state.reviewFilter;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      const content = document.getElementById('reviews-content');
      if (content) content.innerHTML = renderReviewsBody();
      return;
    }

    const featCat = target.closest('[data-feature-cat]');
    if (featCat) {
      state.featureCategory = featCat.getAttribute('data-feature-cat');
      document.querySelectorAll('[data-feature-cat]').forEach((b) => {
        const active = b.getAttribute('data-feature-cat') === state.featureCategory;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      refreshFeaturesDeckOnly();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (target.id === 'feature-search-clear' || target.closest('#feature-search-clear')) {
      state.featureQuery = '';
      const input = document.getElementById('feature-search');
      if (input) input.value = '';
      refreshFeaturesDeckOnly();
      return;
    }

    if (target.closest('[data-reset-features]')) {
      state.featureCategory = 'All';
      state.featureQuery = '';
      renderPage();
      return;
    }

    const toolkitBtn = target.closest('[data-toolkit-group]');
    if (toolkitBtn) {
      state.activeToolkitGroup = toolkitBtn.getAttribute('data-toolkit-group');
      const body = document.getElementById('toolkit-directory-body');
      if (body) body.innerHTML = renderDirectoryCardInner();
      return;
    }

    const stepBtn = target.closest('[data-toggle-step]');
    if (stepBtn) {
      const step = stepBtn.getAttribute('data-toggle-step');
      const idx = state.completedSteps.indexOf(step);
      if (idx >= 0) state.completedSteps.splice(idx, 1);
      else state.completedSteps.push(step);
      const done = state.completedSteps.includes(step);
      stepBtn.classList.toggle('is-done', done);
      stepBtn.setAttribute('aria-pressed', String(done));
      const iconWrap = stepBtn.querySelector('[data-step-icon]');
      if (iconWrap) {
        iconWrap.innerHTML = done ? ICONS.checkCircle() : ICONS.circle();
        iconWrap.style.color = done ? 'var(--md-on-secondary-container)' : 'var(--md-outline)';
      }
      const prog = document.getElementById('install-progress-label');
      if (prog) prog.textContent = `${state.completedSteps.length} / ${DATA.INSTALL_STEPS_FULL.length} completed`;
      return;
    }

    const clTag = target.closest('[data-changelog-tag]');
    if (clTag) {
      state.changelogTag = clTag.getAttribute('data-changelog-tag');
      document.querySelectorAll('[data-changelog-tag]').forEach((b) => {
        const active = b.getAttribute('data-changelog-tag') === state.changelogTag;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      refreshChangelogOnly();
      return;
    }

    if (target.id === 'changelog-search-clear' || target.closest('#changelog-search-clear')) {
      state.changelogQuery = '';
      const input = document.getElementById('changelog-search');
      if (input) input.value = '';
      refreshChangelogOnly();
      return;
    }

    if (target.closest('[data-reset-changelog]')) {
      state.changelogTag = 'All';
      state.changelogQuery = '';
      renderPage();
      return;
    }

    const relToggle = target.closest('[data-toggle-release]');
    if (relToggle) {
      const ver = relToggle.getAttribute('data-toggle-release');
      const idx = state.expandedReleases.indexOf(ver);
      if (idx >= 0) state.expandedReleases.splice(idx, 1);
      else state.expandedReleases.push(ver);
      refreshChangelogOnly();
      return;
    }

    if (target.closest('[data-reset-article-form]')) {
      state.articleForm = { title: '', url: '', email: '', errors: {}, submitted: false };
      const mount = document.getElementById('article-form-mount');
      if (mount) mount.innerHTML = renderArticleFormArea();
    }
  });

  document.addEventListener('input', (e) => {
    const target = e.target;
    if (!(target instanceof HTMLInputElement)) return;
    if (target.id === 'feature-search') {
      state.featureQuery = target.value;
      refreshFeaturesDeckOnly();
    } else if (target.id === 'changelog-search') {
      state.changelogQuery = target.value;
      refreshChangelogOnly();
    } else if (target.id === 'palette-search-input') {
      state.paletteQuery = target.value;
      state.paletteIndex = 0;
      renderPaletteResults();
    } else if (target.id === 'article-title') {
      state.articleForm.title = target.value;
    } else if (target.id === 'article-url') {
      state.articleForm.url = target.value;
    } else if (target.id === 'article-email') {
      state.articleForm.email = target.value;
    }
  });

  document.addEventListener('submit', (e) => {
    const target = e.target;
    if (!(target instanceof HTMLFormElement) || target.id !== 'article-submit-form') return;
    e.preventDefault();
    const res = validateArticleSubmission(state.articleForm);
    state.articleForm.errors = res.errors;
    if (res.valid) state.articleForm.submitted = true;
    const mount = document.getElementById('article-form-mount');
    if (mount) mount.innerHTML = renderArticleFormArea();
  });

  /* Hardware-accelerated 3D TiltCard pointer delegation */
  document.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || prefersReducedMotion) return;
    const target = e.target;
    if (!(target instanceof Element)) return;
    const aboutStage = target.closest('[data-about-stage]');
    if (aboutStage instanceof HTMLElement) {
      const rect = aboutStage.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      aboutStage.style.setProperty('--stage-mx', (px * 14).toFixed(2) + 'px');
      aboutStage.style.setProperty('--stage-my', (py * 14).toFixed(2) + 'px');
    }
    const card = target.closest('[data-tilt-card]');
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const maxTilt = Number(card.getAttribute('data-max-tilt')) || 6;
    const rx = (0.5 - py) * maxTilt * 2;
    const ry = (px - 0.5) * maxTilt * 2;
    card.classList.add('is-tilting');
    card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateZ(0)`;
    const sheen = card.querySelector('.tilt-sheen');
    if (sheen) {
      sheen.style.background = `radial-gradient(380px circle at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, rgba(255,255,255,0.68), color-mix(in srgb, var(--df-edge-c) 14%, transparent) 38%, color-mix(in srgb, var(--df-edge-b) 10%, transparent) 60%, transparent 72%)`;
    }
  });

  document.addEventListener(
    'pointerleave',
    (e) => {
      const target = e.target;
      if (!(target instanceof Element)) return;
      if (target.matches('[data-about-stage]') && target instanceof HTMLElement) {
        target.style.setProperty('--stage-mx', '0px');
        target.style.setProperty('--stage-my', '0px');
      }
      if (!target.matches('[data-tilt-card]')) return;
      target.classList.remove('is-tilting');
      target.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0)';
    },
    true
  );

  /* Non-inline image fallback for creator portrait (LinkedIn -> local bundled photo -> initials) */
  document.addEventListener(
    'error',
    (e) => {
      const target = e.target;
      if (!(target instanceof HTMLImageElement) || !target.hasAttribute('data-portrait-fallback')) return;
      const fallbackSrc = target.getAttribute('data-fallback-src');
      if (fallbackSrc && !target.dataset.triedFallback) {
        target.dataset.triedFallback = '1';
        target.src = fallbackSrc;
        return;
      }
      target.hidden = true;
      const fallback = target.parentElement && target.parentElement.querySelector('.about-initials-fallback');
      if (fallback instanceof HTMLElement) fallback.hidden = false;
    },
    true
  );

  /* Global Keyboard Shortcuts */
  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (state.paletteOpen) closePalette();
      else openPalette();
      return;
    }

    if (state.lightbox.open) {
      const len = state.lightbox.slides.length;
      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowRight' && len > 1) {
        state.lightbox.index = (state.lightbox.index + 1) % len;
        state.lightbox.zoomed = false;
        renderLightbox();
      } else if (e.key === 'ArrowLeft' && len > 1) {
        state.lightbox.index = (state.lightbox.index - 1 + len) % len;
        state.lightbox.zoomed = false;
        renderLightbox();
      }
      return;
    }

    if (state.paletteOpen) {
      const filtered = filterCommands(buildCommands(), state.paletteQuery).slice(0, 12);
      if (e.key === 'Escape') {
        e.preventDefault();
        closePalette();
      } else if (e.key === 'ArrowDown' && filtered.length) {
        e.preventDefault();
        state.paletteIndex = (state.paletteIndex + 1) % filtered.length;
        renderPaletteResults();
      } else if (e.key === 'ArrowUp' && filtered.length) {
        e.preventDefault();
        state.paletteIndex = (state.paletteIndex - 1 + filtered.length) % filtered.length;
        renderPaletteResults();
      } else if (e.key === 'Enter' && filtered[state.paletteIndex]) {
        e.preventDefault();
        const chosen = filtered[state.paletteIndex];
        closePalette();
        chosen.run();
      }
    }
  });

  window.addEventListener('hashchange', () => {
    const next = parseHashPage();
    if (next !== state.page) navigate(next, false);
  });

  window.addEventListener('scroll', onScrollEvent, { passive: true });
  window.addEventListener('resize', onScrollEvent, { passive: true });

  /* ------------------------------------------------------------------------
   * 14. Boot Application
   * ------------------------------------------------------------------------ */
  applyTheme(state.theme);
  syncSeoMeta(state.page);
  renderHeader();
  renderFooter();
  renderPage();
  updateScrollEffects();
})();
