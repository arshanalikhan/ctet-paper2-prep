/* CTET Paper II prep: static site renderer (no build step).
 *
 * Routes (hash based, so GitHub Pages needs no server config):
 *   #/                                   -> content/home.md
 *   #/<page>                             -> content/<page>.md
 *   #/subjects/<slug>                    -> content/subjects/<slug>/index.md
 *   #/subjects/<slug>/notes|facts        -> content/subjects/<slug>/<tab>.md
 *   #/subjects/<slug>/practice           -> generated from data/questions.js
 *   ...?h=<heading-id>                   -> scroll to that heading
 *
 * Markdown: GFM via marked; callouts with "> [!TIP] Title"; widgets with ```widget fenced blocks.
 */
(function () {
  'use strict';

  const S = { site: null, texts: new Map(), route: null, seq: 0, index: null, indexing: null };

  // ---------------------------------------------------------------- helpers
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function h(tag, attrs, ...kids) {
    const n = document.createElement(tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (v == null || v === false) continue;
        if (k === 'class') n.className = v;
        else if (k === 'text') n.textContent = v;
        else if (k === 'html') n.innerHTML = v;
        else if (k.startsWith('on') && typeof v === 'function') n.addEventListener(k.slice(2), v);
        else n.setAttribute(k, v === true ? '' : String(v));
      }
    }
    for (const kid of kids.flat(Infinity)) {
      if (kid == null || kid === false) continue;
      n.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
    }
    return n;
  }

  const escapeHtml = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function slugify(text) {
    return String(text)
      .toLowerCase()
      .normalize('NFKD').replace(/[̀-ͯ]/g, '')
      .replace(/&[a-z]+;/g, ' ')
      .replace(/[^a-z0-9ऀ-ॿ\s-]/g, ' ')
      .trim()
      .replace(/[\s-]+/g, '-')
      .slice(0, 80);
  }

  function visibleText(el) {
    const c = el.cloneNode(true);
    c.querySelectorAll('.anchor, .study-toggle, button').forEach((n) => n.remove());
    return c.textContent.replace(/\s+/g, ' ').trim();
  }

  function headingPlain(md) {
    return md
      .replace(/`([^`]+)`/g, '$1')
      .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
      .replace(/<[^>]+>/g, '')
      .replace(/[*_~]/g, '')
      .trim();
  }

  // Per-viewer conveniences only (theme, progress). Never required for rendering.
  const store = {
    get(key, fallback) {
      try { const v = localStorage.getItem(key); return v == null ? fallback : JSON.parse(v); } catch (e) { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* ignore */ }
    },
  };

  function fetchText(url) {
    if (!S.texts.has(url)) {
      const p = fetch(url, { cache: 'no-cache' })
        .then((r) => (r.ok ? r.text() : null))
        .catch(() => null)
        .then((t) => { if (t == null) S.texts.delete(url); return t; });
      S.texts.set(url, p);
    }
    return S.texts.get(url);
  }
  function fetchJSON(url) {
    return fetch(url, { cache: 'no-cache' }).then((r) => (r.ok ? r.json() : null)).catch(() => null);
  }

  const mdToHtml = (md) => window.marked.parse(md.replace(/\r\n?/g, '\n'), { gfm: true });

  // ---------------------------------------------------------------- routing
  const TABS = [['overview', 'Overview', ''], ['notes', 'Notes', '/notes'], ['facts', 'Quick facts', '/facts'], ['practice', 'Practice', '/practice']];
  function subjectBySlug(slug) { return S.site.subjects.find((s) => s.slug === slug); }
  function subjectByCode(code) { return S.site.subjects.find((s) => s.code === code); }

  function parseRoute() {
    let raw = location.hash.replace(/^#\/?/, '');
    try { raw = decodeURIComponent(raw); } catch (e) { /* keep raw */ }
    const qi = raw.indexOf('?');
    const pathPart = qi >= 0 ? raw.slice(0, qi) : raw;
    const query = qi >= 0 ? raw.slice(qi + 1) : '';
    const path = pathPart.replace(/\/+$/, '') || 'home';
    const anchor = new URLSearchParams(query).get('h');
    const m = path.match(/^subjects\/([a-z]+)(?:\/(notes|facts|practice))?$/);
    if (m && subjectBySlug(m[1])) {
      const subject = subjectBySlug(m[1]);
      const tab = m[2] || 'overview';
      return { path, anchor, query, subject, tab, file: tab === 'practice' ? null : `content/subjects/${subject.slug}/${m[2] || 'index'}.md` };
    }
    if (!/^[a-z0-9][a-z0-9-]*$/.test(path)) return { path, anchor, query, file: null };
    return { path, anchor, query, file: `content/${path}.md` };
  }

  function routeHref(path, anchor) {
    const p = path === 'home' ? '' : path;
    return `#/${p}${anchor ? `?h=${encodeURIComponent(anchor)}` : ''}`;
  }

  // Every Markdown page in reading order (pager + search).
  function allPages() {
    const list = [];
    for (const sec of S.site.nav) {
      if (sec.subjects) {
        for (const s of S.site.subjects) {
          list.push({ route: `subjects/${s.slug}`, title: `${s.name}: overview`, file: `content/subjects/${s.slug}/index.md` });
          list.push({ route: `subjects/${s.slug}/notes`, title: `${s.name}: notes`, file: `content/subjects/${s.slug}/notes.md` });
          list.push({ route: `subjects/${s.slug}/facts`, title: `${s.name}: quick facts`, file: `content/subjects/${s.slug}/facts.md` });
        }
      } else {
        for (const it of sec.items) if (it.route) list.push({ route: it.route, title: it.title, file: `content/${it.route}.md` });
      }
    }
    return list;
  }

  // ---------------------------------------------------------------- page rendering
  async function render() {
    const r = parseRoute();
    const prev = S.route;
    S.route = r;
    updateNav(r);
    closeNav();
    if (prev && prev.path === r.path) { scrollToAnchor(r.anchor, true); return; }

    const seq = ++S.seq;
    const doc = $('#doc');
    doc.setAttribute('aria-busy', 'true');
    renderPageHead(r);

    let ok = true;
    if (r.subject && r.tab === 'practice') {
      renderPractice(doc, r);
    } else {
      const md = r.file ? await fetchText(r.file) : null;
      if (seq !== S.seq) return;
      if (md == null) { ok = false; renderMissing(doc); }
      else {
        doc.innerHTML = mdToHtml(md);
        await enhance(doc, r, seq);
      }
    }
    if (seq !== S.seq) return;

    const h1 = $('h1', doc);
    const pageTitle = h1 ? visibleText(h1) : S.site.title;
    document.title = r.path === 'home' ? `${S.site.title} Prep` : `${pageTitle} · ${S.site.title}`;
    buildToc(doc, r);
    renderPager(r, ok);
    doc.removeAttribute('aria-busy');
    if (r.anchor) scrollToAnchor(r.anchor, false);
    else window.scrollTo(0, 0);
    if (prev) $('#main').focus({ preventScroll: true });
  }

  function scrollToAnchor(id, smooth) {
    if (!id) return;
    const t = document.getElementById(id);
    if (!t) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    t.scrollIntoView({ block: 'start', behavior: smooth && !reduce ? 'smooth' : 'auto' });
  }

  function renderMissing(doc) {
    doc.replaceChildren(
      h('h1', { text: 'Page not found' }),
      h('div', { class: 'notice' },
        h('h2', { text: 'Nothing here' }),
        h('p', { text: 'This page does not exist. Use the menu or search to find what you need.' }),
        h('p', {}, h('a', { href: '#/', text: 'Back to home' }))));
  }

  function renderPageHead(r) {
    const head = $('#page-head');
    head.replaceChildren();
    if (!r.subject) return;
    const s = r.subject;
    head.append(h('div', { class: 'subject-head' },
      h('div', { class: 'subject-title' }, h('span', { class: 'code-badge', text: s.code }), h('span', { text: s.name }), h('span', { class: 'subject-qs', text: s.qs_label })),
      h('nav', { class: 'tabs', 'aria-label': `${s.name} sections` },
        TABS.map(([key, label, suffix]) => h('a', {
          href: `#/subjects/${s.slug}${suffix}`,
          class: r.tab === key ? 'active' : null,
          'aria-current': r.tab === key ? 'page' : null,
          text: label,
        })))));
  }

  const CALLOUTS = {
    note: 'Note', tip: 'Tip', important: 'Important', warning: 'Warning', caution: 'Caution',
    trap: 'Common trap', example: 'Example', pyq: 'From past papers', key: 'Key idea', recall: 'Recall',
  };

  async function enhance(doc, r, seq) {
    const used = new Set();
    for (const hd of $$('h1, h2, h3, h4', doc)) {
      let id = slugify(visibleText(hd)) || 'section';
      const base = id;
      let n = 2;
      while (used.has(id)) id = `${base}-${n++}`;
      used.add(id);
      hd.id = id;
      if (hd.tagName !== 'H1') hd.append(h('a', { class: 'anchor', href: routeHref(r.path, id), 'aria-label': 'Link to this section', text: '#' }));
    }

    for (const t of $$('table', doc)) {
      const wrap = h('div', { class: 'table-wrap' });
      t.replaceWith(wrap);
      wrap.append(t);
    }

    for (const bq of $$('blockquote', doc)) {
      const p = bq.firstElementChild;
      if (!p || p.tagName !== 'P') continue;
      const m = p.innerHTML.match(/^\s*\[!([A-Za-z]+)\]([^\n]*)\n?/);
      if (!m) continue;
      const type = m[1].toLowerCase();
      const title = m[2].replace(/<br\s*\/?>\s*$/, '').trim() || CALLOUTS[type] || type;
      p.innerHTML = p.innerHTML.slice(m[0].length).replace(/^\s*<br\s*\/?>/, '');
      if (!p.textContent.trim() && !p.querySelector('img')) p.remove();
      bq.classList.add('callout', `callout-${type}`);
      bq.prepend(h('div', { class: 'callout-title', html: title }));
    }

    for (const a of $$('a[href^="http"]', doc)) { a.target = '_blank'; a.rel = 'noopener'; }

    const jobs = [];
    for (const code of $$('pre > code.language-widget', doc)) {
      const opts = parseWidgetOpts(code.textContent);
      const host = h('div', { class: 'widget' });
      code.parentElement.replaceWith(host);
      jobs.push(renderWidget(host, opts, r));
    }
    await Promise.all(jobs);
    if (seq !== S.seq) return;

    if (r.subject && r.tab === 'notes') addStudyToggles(doc, r.subject);
  }

  function parseWidgetOpts(text) {
    const opts = {};
    for (const line of text.split('\n')) {
      const m = line.match(/^\s*([a-z-]+)\s*:\s*(.*?)\s*$/i);
      if (m) opts[m[1].toLowerCase()] = m[2];
    }
    return opts;
  }

  // ---------------------------------------------------------------- "studied" progress (per viewer)
  const PROGRESS_KEY = 'ctet-progress';
  function getProgress() { return store.get(PROGRESS_KEY, {}) || {}; }
  function setDone(slug, id, done) {
    const p = getProgress();
    p[slug] = p[slug] || {};
    if (done) p[slug][id] = 1; else delete p[slug][id];
    store.set(PROGRESS_KEY, p);
  }

  function addStudyToggles(doc, subject) {
    const done = getProgress()[subject.slug] || {};
    for (const h2 of $$('h2', doc)) {
      const id = h2.id;
      const btn = h('button', { type: 'button', class: 'study-toggle', 'aria-pressed': done[id] ? 'true' : 'false' });
      const paint = () => {
        const on = btn.getAttribute('aria-pressed') === 'true';
        btn.textContent = on ? '✓ Revised' : 'Mark revised';
        btn.setAttribute('aria-label', `${on ? 'Unmark' : 'Mark'} "${h2.firstChild ? h2.firstChild.textContent : id}" as revised`);
      };
      btn.addEventListener('click', () => {
        const on = btn.getAttribute('aria-pressed') !== 'true';
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
        setDone(subject.slug, id, on);
        paint();
      });
      paint();
      h2.prepend(btn);
    }
  }

  // Topics of a subject = the h2 headings of its notes page.
  async function subjectTopics(subject) {
    const md = await fetchText(`content/subjects/${subject.slug}/notes.md`);
    if (!md) return [];
    const topics = [];
    const used = new Set();
    let fence = false;
    for (const line of md.split('\n')) {
      if (/^\s{0,3}(```|~~~)/.test(line)) { fence = !fence; continue; }
      if (fence) continue;
      const m = line.match(/^##\s+(.+?)\s*#*\s*$/);
      if (!m) continue;
      const title = headingPlain(m[1]);
      let id = slugify(title) || 'section';
      const base = id;
      let n = 2;
      while (used.has(id)) id = `${base}-${n++}`;
      used.add(id);
      topics.push({ id, title });
    }
    return topics;
  }

  // ---------------------------------------------------------------- widgets
  async function renderWidget(host, opts, r) {
    const type = opts.type;
    const subject = opts.subject ? subjectByCode(opts.subject.toUpperCase()) : r.subject;
    try {
      if (type === 'countdown') return renderCountdown(host);
      if (type === 'subjects') return await renderSubjectCards(host);
      if (type === 'checklist' && subject) return await renderChecklist(host, subject);
      if (type === 'bars') return renderBars(host, opts);
      if (type === 'mock-score') return renderMockScore(host);
      if (window.SiteWidgets && typeof window.SiteWidgets[type] === 'function') return await window.SiteWidgets[type](host, opts, r);
      host.append(h('p', { class: 'muted', text: `Unknown widget: ${type}` }));
    } catch (e) {
      host.append(h('p', { class: 'muted', text: 'This panel could not be drawn.' }));
      console.error(e);
    }
  }

  function renderCountdown(host) {
    const ex = S.site.exam;
    const start = new Date(ex.start);
    const end = new Date(ex.end);
    const num = h('div', { class: 'hero-num' });
    const label = h('div', { class: 'hero-label' });
    const paint = () => {
      const now = new Date();
      const ms = start - now;
      if (ms > 0) {
        const mins = Math.floor(ms / 60000);
        const d = Math.floor(mins / 1440);
        const hr = Math.floor((mins % 1440) / 60);
        const mi = mins % 60;
        num.textContent = d > 0 ? `${d}d ${hr}h` : `${hr}h ${String(mi).padStart(2, '0')}m`;
        label.textContent = `to Paper II · ${ex.when}`;
      } else if (now < end) {
        num.textContent = 'Now';
        label.textContent = 'Paper II is in progress. All the best!';
      } else {
        num.textContent = 'Done';
        label.textContent = `Paper II was held on ${ex.when}. Watch ctet.nic.in for the answer key and result.`;
      }
    };
    paint();
    const t = setInterval(() => { if (!host.isConnected) clearInterval(t); else paint(); }, 30000);
    host.append(h('div', { class: 'hero' },
      h('div', {}, num, label),
      h('ul', { class: 'hero-facts' }, ex.facts.map(([k, v]) => h('li', {}, h('b', { text: `${k}: ` }), v)))));
  }

  async function renderSubjectCards(host) {
    const progress = getProgress();
    const grid = h('div', { class: 'cards' });
    host.append(grid);
    const topicsList = await Promise.all(S.site.subjects.map((s) => subjectTopics(s)));
    S.site.subjects.forEach((s, i) => {
      const topics = topicsList[i];
      const done = topics.filter((t) => (progress[s.slug] || {})[t.id]).length;
      const pct = topics.length ? Math.round((done / topics.length) * 100) : 0;
      const tried = practiceStats(s.code);
      grid.append(h('div', { class: 'card' },
        h('a', { class: 'card-title', href: `#/subjects/${s.slug}`, style: 'text-decoration:none;color:inherit' },
          h('span', { class: 'code-badge', text: s.code }), h('span', { text: s.name })),
        h('div', { class: 'card-text', text: s.blurb }),
        h('div', { class: 'card-links' },
          h('a', { href: `#/subjects/${s.slug}/notes`, text: 'Notes' }),
          h('a', { href: `#/subjects/${s.slug}/facts`, text: 'Quick facts' }),
          h('a', { href: `#/subjects/${s.slug}/practice`, text: 'Practice' })),
        h('div', { class: 'card-meta' },
          h('span', { text: s.qs_label }),
          h('span', { text: topics.length ? `${done}/${topics.length} revised${tried.tried ? ` · ${tried.right}/${tried.tried} right` : ''}` : '' })),
        topics.length ? h('div', { class: 'meter', role: 'img', 'aria-label': `${pct}% of topics revised` }, h('span', { style: `width:${pct}%` })) : null));
    });
  }

  async function renderChecklist(host, subject) {
    const topics = await subjectTopics(subject);
    if (!topics.length) { host.append(h('p', { class: 'muted', text: 'No topics yet.' })); return; }
    const done = getProgress()[subject.slug] || {};
    const list = h('ul', { class: 'checklist' });
    const counter = h('p', { class: 'muted' });
    const paintCount = () => {
      const d = (getProgress()[subject.slug]) || {};
      const n = topics.filter((t) => d[t.id]).length;
      counter.textContent = `${n} of ${topics.length} topics marked revised (saved in this browser only).`;
    };
    for (const t of topics) {
      const id = `chk-${subject.slug}-${t.id}`;
      const cb = h('input', { type: 'checkbox', id, checked: done[t.id] ? true : null, 'aria-label': `Revised: ${t.title}` });
      const li = h('li', { class: done[t.id] ? 'done' : null }, cb,
        h('a', { href: routeHref(`subjects/${subject.slug}/notes`, t.id), text: t.title }));
      cb.addEventListener('change', () => { setDone(subject.slug, t.id, cb.checked); li.classList.toggle('done', cb.checked); paintCount(); });
      list.append(li);
    }
    paintCount();
    host.append(list, counter);
  }

  // ```widget
  // type: bars
  // title: SST content, Feb 2026 (Code Y)
  // sub: questions per unit
  // data: History=13; Geography=14; Social & Political Life=13
  // ```
  function renderBars(host, opts) {
    const rows = String(opts.data || '').split(';').map((x) => x.split('=')).filter((x) => x.length === 2)
      .map(([k, v]) => ({ label: k.trim(), value: +v }));
    const max = Math.max(1, ...rows.map((r) => r.value));
    const box = h('div', { class: 'chart' },
      opts.title ? h('div', { class: 'chart-title', text: opts.title }) : null,
      opts.sub ? h('div', { class: 'chart-sub', text: opts.sub }) : null);
    const body = h('div', { class: 'chart-body hbar' });
    for (const r of rows) {
      body.append(h('div', { class: 'hbar-row', tabindex: '0', 'aria-label': `${r.label}: ${r.value}` },
        h('div', { class: 'hbar-label', title: r.label, text: r.label }),
        h('div', { class: 'hbar-track' },
          h('div', { class: 'hbar-fill', style: `width:${(100 * r.value) / max}%` }),
          h('span', { class: 'hbar-val', style: `left:${(100 * r.value) / max}%`, text: String(r.value) })),
        h('div', {})));
    }
    box.append(body);
    host.append(box);
  }

  // ---------------------------------------------------------------- practice tab (questions from data/questions.js)
  const PRACTICE_KEY = 'ctet-practice';
  const getAnswers = () => { const a = store.get(PRACTICE_KEY, {}); return a && typeof a === 'object' ? a : {}; };
  function practiceStats(code) {
    const D = window.CTET_MOCK;
    if (!D) return { tried: 0, right: 0 };
    const ans = getAnswers();
    let tried = 0; let right = 0;
    for (const q of D.questions) {
      if (q.subject !== code || ans[q.no] == null) continue;
      tried++;
      if (ans[q.no] === q.answer) right++;
    }
    return { tried, right };
  }

  function renderPractice(doc, r) {
    const s = r.subject;
    const D = window.CTET_MOCK;
    doc.replaceChildren(h('h1', { text: `${s.name}: practice` }));
    if (!D) { doc.append(h('div', { class: 'notice' }, h('h2', { text: 'Questions did not load' }), h('p', { text: 'Reload the page.' }))); return; }
    const mine = D.questions.filter((q) => q.subject === s.code);
    doc.append(h('p', { class: 'lead', text: `${mine.length} original CTET-style questions, written from the official syllabus and the patterns in recent papers. Pick an option to see the answer and why.` }));
    doc.append(h('div', { class: 'callout callout-note' },
      h('div', { class: 'callout-title', text: 'Same questions as the full mock' }),
      h('p', {}, 'These questions also make up the ', h('a', { href: 'mock/', text: 'full 150-question mock' }), '. If you want to sit the mock unseen, take it first and come back here to review.')));

    const sel = h('select', { 'aria-label': 'Show' },
      h('option', { value: '', text: 'All questions' }), h('option', { value: 'todo', text: 'Not tried yet' }), h('option', { value: 'wrong', text: 'Got wrong' }));
    const count = h('span', { class: 'muted', style: 'font-size:13px' });
    const reset = h('button', { type: 'button', class: 'btn-ghost', text: 'Clear my answers' });
    doc.append(h('div', { class: 'filters' }, h('label', {}, 'Show', sel), count, reset));
    const list = h('div', { class: 'q-list' });
    doc.append(list);

    const paint = () => {
      const ans = getAnswers();
      const keep = (q) => {
        if (sel.value === 'todo') return ans[q.no] == null;
        if (sel.value === 'wrong') return ans[q.no] != null && ans[q.no] !== q.answer;
        return true;
      };
      const shown = mine.filter(keep);
      count.textContent = `${shown.length} shown`;
      const kids = [];
      let lastPassage = null;
      for (const q of shown) {
        if (q.passage && q.passage !== lastPassage && D.passages[q.passage]) {
          const p = D.passages[q.passage];
          kids.push(h('details', { class: 'passage', open: true },
            h('summary', { text: p.title }),
            h('div', { class: `passage-text${p.poem ? ' poem' : ''}`, lang: p.lang || null, text: p.text })));
        }
        lastPassage = q.passage || null;
        kids.push(questionCard(q, ans[q.no]));
      }
      if (!kids.length) kids.push(h('p', { class: 'muted', text: 'Nothing to show with this filter.' }));
      list.replaceChildren(...kids);
    };

    function questionCard(q, chosen) {
      const card = h('article', { class: 'q-card', lang: q.lang || null });
      const meta = h('div', { class: 'pyq-meta' },
        h('span', { class: 'pill', text: `Mock Q.${q.no}` }), q.topic ? h('span', { class: 'pill', text: q.topic }) : null);
      const opts = h('ol', { class: 'q-opts' });
      const why = h('div', { class: 'q-why', hidden: true });
      const show = (pick) => {
        $$('button', opts).forEach((b, i) => {
          const n = i + 1;
          b.classList.toggle('is-right', n === q.answer);
          b.classList.toggle('is-wrong', n === pick && pick !== q.answer);
          b.setAttribute('aria-pressed', n === pick ? 'true' : 'false');
        });
        why.hidden = false;
        why.replaceChildren(
          h('p', { class: pick === q.answer ? 'q-ok' : 'q-bad', text: pick === q.answer ? '✓ Correct' : `✗ Not quite. Answer: (${q.answer})` }),
          h('p', { text: q.why }));
      };
      q.options.forEach((o, i) => {
        const b = h('button', { type: 'button', class: 'q-opt', 'aria-pressed': 'false' }, h('span', { class: 'q-num', text: `(${i + 1})` }), h('span', { text: o }));
        b.addEventListener('click', () => {
          const a = getAnswers();
          a[q.no] = i + 1;
          store.set(PRACTICE_KEY, a);
          show(i + 1);
        });
        opts.append(h('li', {}, b));
      });
      card.append(meta, h('p', { class: 'q-text', text: q.q }), opts, why);
      if (chosen != null) show(chosen);
      return card;
    }

    sel.addEventListener('change', paint);
    reset.addEventListener('click', () => {
      const a = getAnswers();
      for (const q of mine) delete a[q.no];
      store.set(PRACTICE_KEY, a);
      paint();
    });
    paint();
  }

  // Last mock attempt (mock/mock.js stores it under ctet-mock).
  function renderMockScore(host) {
    const D = window.CTET_MOCK;
    const at = store.get('ctet-mock', null);
    if (!D || !at || !at.submitted) {
      host.append(h('p', { class: 'muted' }, 'No mock submitted yet in this browser. ', h('a', { href: 'mock/', text: 'Start the full mock' }), '.'));
      return;
    }
    let right = 0;
    for (const q of D.questions) if (at.ans && at.ans[q.no] === q.answer) right++;
    host.append(h('p', {}, h('strong', { text: `Last mock: ${right} / 150` }), ` (${right >= 90 ? 'above' : 'below'} the 90-mark pass line). `, h('a', { href: 'mock/', text: 'Open the mock' })));
  }

  // ---------------------------------------------------------------- nav, toc, pager
  function renderNav() {
    const nav = $('#sidebar');
    nav.replaceChildren();
    for (const sec of S.site.nav) {
      const box = h('div', { class: 'nav-sec' }, h('div', { class: 'nav-title', text: sec.title }));
      if (sec.subjects) {
        for (const s of S.site.subjects) {
          box.append(h('a', { class: 'nav-link nav-subject-link', href: `#/subjects/${s.slug}`, 'data-subject': s.slug, title: s.qs_label },
            h('span', { class: 'code-badge', text: s.code }), h('span', { text: s.name })));
        }
      } else {
        for (const it of sec.items) {
          box.append(h('a', { class: 'nav-link', href: it.href || routeHref(it.route), 'data-route': it.route || null },
            h('span', { text: it.title }), it.badge ? h('span', { class: 'nav-badge', text: it.badge }) : null));
        }
      }
      nav.append(box);
    }
    nav.append(h('p', { class: 'nav-credit' }, h('span', { text: 'Created by ' }), h('strong', { text: S.site.author })));
  }

  function updateNav(r) {
    for (const a of $$('#sidebar a[data-route]')) {
      const on = a.dataset.route === r.path;
      a.classList.toggle('active', on);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    }
    for (const a of $$('#sidebar a[data-subject]')) {
      const on = !!(r.subject && a.dataset.subject === r.subject.slug);
      a.classList.toggle('active', on);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    }
  }

  let tocObserver = null;
  function buildToc(doc, r) {
    const toc = $('#toc');
    toc.replaceChildren();
    if (tocObserver) { tocObserver.disconnect(); tocObserver = null; }
    const heads = $$('h2, h3', doc).filter((x) => x.id);
    if (heads.length < 3) return;
    const mkList = () => h('ul', {}, heads.map((x) => h('li', { class: x.tagName === 'H3' ? 'l3' : 'l2' },
      h('a', { href: routeHref(r.path, x.id), 'data-id': x.id, text: visibleText(x) }))));
    toc.append(h('div', { class: 'toc-title', text: 'On this page' }), mkList());
    const h2s = heads.filter((x) => x.tagName === 'H2');
    if (h2s.length >= 4 && r.path !== 'home') {
      const first = $('h1', doc);
      const inline = h('details', { class: 'toc-inline' }, h('summary', { text: 'On this page' }), mkList());
      if (first && first.nextElementSibling) first.nextElementSibling.after(inline); else doc.prepend(inline);
    }
    const links = new Map($$('a[data-id]', toc).map((a) => [a.dataset.id, a]));
    tocObserver = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        links.forEach((a) => a.classList.remove('current'));
        const a = links.get(e.target.id);
        if (a) a.classList.add('current');
      }
    }, { rootMargin: '-60px 0px -70% 0px' });
    heads.forEach((x) => tocObserver.observe(x));
  }

  function renderPager(r, ok) {
    const pager = $('#pager');
    pager.replaceChildren();
    if (!ok) return;
    const pages = allPages();
    const i = pages.findIndex((p) => p.route === r.path);
    if (i < 0) return;
    const prev = pages[i - 1];
    const next = pages[i + 1];
    if (prev) pager.append(h('a', { class: 'prev', href: routeHref(prev.route) }, h('span', { class: 'dir', text: 'Previous' }), prev.title));
    if (next) pager.append(h('a', { class: 'next', href: routeHref(next.route) }, h('span', { class: 'dir', text: 'Next' }), next.title));
  }

  // ---------------------------------------------------------------- search
  function stripMd(s) {
    return s
      .replace(/```[\s\S]*?```/g, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
      .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
      .replace(/[`*_>#|~]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  async function buildIndex() {
    const pages = allPages();
    const texts = await Promise.all(pages.map((p) => fetchText(p.file)));
    const index = [];
    pages.forEach((p, i) => {
      const md = texts[i];
      if (!md) return;
      let cur = { route: p.route, page: p.title, heading: null, id: null, lines: [] };
      const push = () => { const text = stripMd(cur.lines.join('\n')); if (text || cur.heading) index.push({ route: cur.route, page: cur.page, heading: cur.heading, id: cur.id, text, lower: `${cur.page} ${cur.heading || ''} ${text}`.toLowerCase() }); };
      const used = new Set();
      let fence = false;
      for (const line of md.split('\n')) {
        if (/^\s{0,3}(```|~~~)/.test(line)) { fence = !fence; cur.lines.push(line); continue; }
        const m = !fence && line.match(/^(#{1,4})\s+(.+?)\s*#*\s*$/);
        if (m) {
          push();
          const title = headingPlain(m[2]);
          let id = slugify(title) || 'section';
          const base = id; let n = 2;
          while (used.has(id)) id = `${base}-${n++}`;
          used.add(id);
          cur = { route: p.route, page: p.title, heading: m[1].length === 1 ? null : title, id: m[1].length === 1 ? null : id, lines: [] };
        } else cur.lines.push(line);
      }
      push();
    });
    return index;
  }

  function ensureIndex() {
    if (!S.indexing) S.indexing = buildIndex().then((ix) => (S.index = ix));
    return S.indexing;
  }

  function highlightTerms(text, terms) {
    let out = escapeHtml(text);
    for (const t of terms) {
      if (t.length < 2) continue;
      const re = new RegExp(`(${t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'ig');
      out = out.replace(re, '<mark>$1</mark>');
    }
    return out;
  }

  function runSearch(q) {
    const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length || !S.index) return [];
    const res = [];
    for (const e of S.index) {
      if (!terms.every((t) => e.lower.includes(t))) continue;
      const hl = (e.heading || '').toLowerCase();
      const pl = e.page.toLowerCase();
      const tl = e.text.toLowerCase();
      let score = 0;
      for (const t of terms) {
        if (hl.includes(t)) score += 8;
        if (pl.includes(t)) score += 3;
        let c = 0; let at = tl.indexOf(t);
        while (at >= 0 && c < 6) { c++; at = tl.indexOf(t, at + t.length); }
        score += c;
      }
      if (hl === terms.join(' ')) score += 10;
      res.push({ e, score });
    }
    return res.sort((a, b) => b.score - a.score).slice(0, 14);
  }

  function snippet(text, terms) {
    const tl = text.toLowerCase();
    let at = -1;
    for (const t of terms) { at = tl.indexOf(t); if (at >= 0) break; }
    if (at < 0) return text.slice(0, 140);
    const start = Math.max(0, at - 50);
    return (start > 0 ? '…' : '') + text.slice(start, start + 150) + (start + 150 < text.length ? '…' : '');
  }

  function initSearch() {
    const input = $('#search');
    const box = $('#search-results');
    let active = -1;
    let results = [];
    const close = () => { box.hidden = true; input.setAttribute('aria-expanded', 'false'); active = -1; };
    const open = () => { box.hidden = false; input.setAttribute('aria-expanded', 'true'); };
    const select = (i) => {
      const items = $$('a', box);
      items.forEach((a, j) => a.setAttribute('aria-selected', j === i ? 'true' : 'false'));
      active = i;
      if (items[i]) items[i].scrollIntoView({ block: 'nearest' });
    };
    const paint = async () => {
      const q = input.value.trim();
      if (!q) { close(); return; }
      open();
      if (!S.index) { box.innerHTML = '<div class="sr-empty">Building the search index…</div>'; await ensureIndex(); if (input.value.trim() !== q) return; }
      results = runSearch(q);
      const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
      if (!results.length) { box.innerHTML = '<div class="sr-empty">No matches. Try fewer or different words.</div>'; return; }
      box.replaceChildren(...results.map(({ e }, i) => {
        const a = h('a', { href: routeHref(e.route, e.id), role: 'option', id: `sr-${i}`, 'aria-selected': 'false' });
        a.innerHTML = `<div class="sr-where">${escapeHtml(e.page)}</div><div class="sr-head">${highlightTerms(e.heading || e.page, terms)}</div><div class="sr-snip">${highlightTerms(snippet(e.text, terms), terms)}</div>`;
        a.addEventListener('click', () => { close(); input.value = ''; input.blur(); });
        return a;
      }));
      select(0);
    };
    let timer = null;
    input.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(paint, 120); });
    input.addEventListener('focus', () => { ensureIndex(); if (input.value.trim()) paint(); });
    input.addEventListener('keydown', (e) => {
      const items = $$('a', box);
      if (e.key === 'ArrowDown') { e.preventDefault(); if (items.length) select(Math.min(active + 1, items.length - 1)); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); if (items.length) select(Math.max(active - 1, 0)); }
      else if (e.key === 'Enter') { if (items[active]) { e.preventDefault(); location.hash = items[active].getAttribute('href'); close(); input.value = ''; input.blur(); } }
      else if (e.key === 'Escape') { close(); input.blur(); }
    });
    document.addEventListener('click', (e) => { if (!e.target.closest('.search')) close(); });
    document.addEventListener('keydown', (e) => {
      if (e.key === '/' && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName) && !e.ctrlKey && !e.metaKey) {
        e.preventDefault(); input.focus();
      }
    });
  }

  // ---------------------------------------------------------------- theme + mobile nav
  const SUN = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  const MOON = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>';

  function initTheme() {
    const btn = $('#theme-btn');
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const current = () => document.documentElement.getAttribute('data-theme') || (mq.matches ? 'dark' : 'light');
    const paint = () => {
      const dark = current() === 'dark';
      btn.innerHTML = dark ? SUN : MOON;
      btn.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
      btn.title = btn.getAttribute('aria-label');
    };
    btn.addEventListener('click', () => {
      const next = current() === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem('ctet-theme', next); } catch (e) { /* ignore */ }
      paint();
    });
    mq.addEventListener('change', paint);
    paint();
  }

  function closeNav() {
    document.body.classList.remove('nav-open');
    const b = $('.menu-btn');
    if (b) b.setAttribute('aria-expanded', 'false');
    const scrim = $('.scrim');
    if (scrim) scrim.hidden = true;
  }
  function initMobileNav() {
    const btn = $('.menu-btn');
    const scrim = $('.scrim');
    const wide = window.matchMedia('(min-width: 881px)');
    const setCollapsed = (c) => {
      document.body.classList.toggle('nav-collapsed', c);
      if (wide.matches) {
        btn.setAttribute('aria-expanded', String(!c));
        btn.setAttribute('aria-label', c ? 'Show navigation' : 'Hide navigation');
        btn.title = c ? 'Show sidebar' : 'Hide sidebar';
      }
    };
    let collapsed = false;
    try { collapsed = localStorage.getItem('ctet-nav') === 'collapsed'; } catch (e) { /* storage blocked */ }
    setCollapsed(collapsed);
    wide.addEventListener('change', () => {
      if (wide.matches) { closeNav(); setCollapsed(document.body.classList.contains('nav-collapsed')); }
      else { btn.setAttribute('aria-label', 'Open navigation'); btn.title = ''; btn.setAttribute('aria-expanded', 'false'); }
    });
    btn.addEventListener('click', () => {
      if (wide.matches) {
        const c = !document.body.classList.contains('nav-collapsed');
        setCollapsed(c);
        try { localStorage.setItem('ctet-nav', c ? 'collapsed' : 'open'); } catch (e) { /* storage blocked */ }
        return;
      }
      const open = !document.body.classList.contains('nav-open');
      document.body.classList.toggle('nav-open', open);
      btn.setAttribute('aria-expanded', String(open));
      scrim.hidden = !open;
    });
    scrim.addEventListener('click', closeNav);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeNav(); });
  }

  // ---------------------------------------------------------------- boot
  async function boot() {
    initTheme();
    initMobileNav();
    if (!window.marked) {
      $('#doc').innerHTML = '<div class="notice"><h2>Could not load the page renderer</h2><p>The Markdown library did not load. Check your connection and reload.</p></div>';
      return;
    }
    S.site = await fetchJSON('site.json');
    if (!S.site) { $('#doc').innerHTML = '<div class="notice"><h2>Site configuration missing</h2><p>site.json could not be loaded.</p></div>'; return; }
    renderNav();
    initSearch();
    window.addEventListener('hashchange', render);
    render();
  }

  window.SITE = { slugify, mdToHtml, subjectTopics, h };
  boot();
})();
