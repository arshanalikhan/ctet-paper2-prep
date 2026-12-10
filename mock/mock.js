/* CTET Paper II OMR mock: booklet on the left, OMR sheet on the right, 150-minute clock,
 * section-wise result with explanations. Questions come from ../data/questions.js (window.CTET_MOCK).
 * The attempt is saved per viewer in localStorage ("ctet-mock"); every access is wrapped. */
(function () {
  'use strict';

  const D = window.CTET_MOCK;
  const $ = (sel, root = document) => root.querySelector(sel);
  const KEY = 'ctet-mock';
  const TOTAL_MS = ((D && D.minutes) || 150) * 60000;
  const PASS = 90;

  function el(tag, attrs, ...kids) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k === 'class') n.className = v;
      else if (k === 'text') n.textContent = v;
      else if (k.startsWith('on') && typeof v === 'function') n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v === true ? '' : String(v));
    }
    for (const kid of kids.flat(Infinity)) {
      if (kid == null || kid === false) continue;
      n.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
    }
    return n;
  }

  // ---------------------------------------------------------------- theme toggle
  $('#theme-toggle').addEventListener('click', () => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const cur = document.documentElement.getAttribute('data-theme') || (mq.matches ? 'dark' : 'light');
    const next = cur === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('ctet-theme', next); } catch (e) { /* ignore */ }
  });

  if (!D || !Array.isArray(D.questions)) {
    $('#screen-start').replaceChildren(el('h1', { text: 'Questions did not load' }), el('p', { text: 'Reload the page.' }));
    return;
  }
  const Q = D.questions;
  const byNo = new Map(Q.map((q) => [q.no, q]));

  const PARTS = [
    { label: 'Part I · CDP', range: 'Q1–30', from: 1, to: 30 },
    { label: 'Part III · Social Studies', range: 'Q31–90', from: 31, to: 90 },
    { label: 'Part IV · English', range: 'Q91–120', from: 91, to: 120 },
    { label: 'Part V · Hindi', range: 'Q121–150', from: 121, to: 150 },
  ];
  const SECTIONS = [
    { label: 'Child Development & Pedagogy', codes: ['CDP'] },
    { label: 'Social Studies: History', codes: ['HIS'], sub: true },
    { label: 'Social Studies: Geography', codes: ['GEO'], sub: true },
    { label: 'Social Studies: Social & Political Life', codes: ['SPL'], sub: true },
    { label: 'Social Studies: pedagogy', codes: ['SSP'], sub: true },
    { label: 'Social Studies (total)', codes: ['HIS', 'GEO', 'SPL', 'SSP'] },
    { label: 'English (Language I)', codes: ['ENG'] },
    { label: 'Hindi (Language II)', codes: ['HIN'] },
  ];

  // ---------------------------------------------------------------- state
  const fresh = () => ({ version: D.version, ans: {}, elapsed: 0, started: false, submitted: false });
  function load() {
    try {
      const s = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (s && typeof s === 'object' && s.version === D.version && s.ans) return s;
    } catch (e) { /* storage blocked or corrupt */ }
    return fresh();
  }
  let S = load();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* not saved */ } };
  const answeredCount = () => Object.keys(S.ans).filter((k) => S.ans[k]).length;

  const fmt = (ms) => {
    const t = Math.max(0, Math.round(ms / 1000));
    const h = Math.floor(t / 3600);
    const m = Math.floor((t % 3600) / 60);
    const s = t % 60;
    return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  // ---------------------------------------------------------------- screens
  const scrStart = $('#screen-start');
  const scrTest = $('#screen-test');
  const scrResult = $('#screen-result');
  function show(which) {
    scrStart.hidden = which !== 'start';
    scrTest.hidden = which !== 'test';
    scrResult.hidden = which !== 'result';
    $('#timer').hidden = which !== 'test';
    document.body.classList.remove('omr-open');
    window.scrollTo(0, 0);
  }

  function renderStart() {
    const box = $('#start-actions');
    box.replaceChildren();
    if (S.submitted) {
      box.append(
        el('button', { type: 'button', class: 'm-btn m-btn-primary', text: 'See your last result', onclick: () => { renderResult(); show('result'); } }),
        el('button', { type: 'button', class: 'm-btn', text: 'Retake the mock', onclick: restart }));
    } else if (S.started) {
      box.append(
        el('button', { type: 'button', class: 'm-btn m-btn-primary', text: `Resume (${fmt(TOTAL_MS - S.elapsed)} left, ${answeredCount()} answered)`, onclick: startTest }),
        el('button', { type: 'button', class: 'm-btn', text: 'Start over', onclick: restart }));
    } else {
      box.append(el('button', { type: 'button', class: 'm-btn m-btn-primary', text: 'Start the 150-minute mock', onclick: startTest }));
    }
  }

  function restart() {
    if (S.started && !S.submitted && !window.confirm('Clear your answers and start again?')) return;
    S = fresh();
    save();
    startTest();
  }

  // ---------------------------------------------------------------- test
  let part = 0;
  let tickTimer = null;
  let last = 0;
  let sinceSave = 0;

  function startTest() {
    S.started = true;
    save();
    buildOmr();
    renderPart(firstUnansweredPart());
    show('test');
    last = Date.now();
    clearInterval(tickTimer);
    tickTimer = setInterval(tick, 1000);
    paintTimer();
  }

  function firstUnansweredPart() {
    const i = PARTS.findIndex((p) => Q.some((q) => q.no >= p.from && q.no <= p.to && !S.ans[q.no]));
    return i < 0 ? 0 : i;
  }

  function tick() {
    const now = Date.now();
    const d = Math.min(now - last, 5000); // a sleeping tab does not eat the clock
    last = now;
    S.elapsed += d;
    sinceSave += d;
    if (sinceSave >= 5000) { save(); sinceSave = 0; }
    paintTimer();
    if (S.elapsed >= TOTAL_MS) submit(true);
  }

  function paintTimer() {
    const left = TOTAL_MS - S.elapsed;
    $('#timer-val').textContent = fmt(left);
    $('#timer').classList.toggle('low', left < 10 * 60000);
  }

  function renderPart(i) {
    part = i;
    const p = PARTS[i];
    $('#parts').replaceChildren(...PARTS.map((x, j) => el('button', {
      type: 'button', 'aria-pressed': j === i ? 'true' : 'false', text: `${x.label} (${x.range})`,
      onclick: () => { renderPart(j); window.scrollTo(0, 0); },
    })));
    const kids = [];
    let lastPassage = null;
    for (let n = p.from; n <= p.to; n++) {
      const q = byNo.get(n);
      if (q.passage && q.passage !== lastPassage) {
        const ps = D.passages[q.passage];
        kids.push(el('div', { class: `m-passage${ps.lang === 'hi' ? ' m-hi' : ''}`, lang: ps.lang || null },
          el('h3', { text: ps.title }), el('div', { class: 'm-passage-text', text: ps.text })));
      }
      lastPassage = q.passage || null;
      kids.push(questionBlock(q));
    }
    $('#booklet').replaceChildren(...kids);
    const nav = $('#part-nav');
    nav.replaceChildren(
      i > 0 ? el('button', { type: 'button', class: 'm-btn', text: `← ${PARTS[i - 1].label}`, onclick: () => { renderPart(i - 1); window.scrollTo(0, 0); } }) : el('span'),
      i < PARTS.length - 1
        ? el('button', { type: 'button', class: 'm-btn m-btn-primary', text: `${PARTS[i + 1].label} →`, onclick: () => { renderPart(i + 1); window.scrollTo(0, 0); } })
        : el('button', { type: 'button', class: 'm-btn m-btn-primary', text: 'Submit the test', onclick: () => submit(false) }));
  }

  function questionBlock(q) {
    const opts = el('ol', { class: 'm-opts' });
    q.options.forEach((o, i) => {
      opts.append(el('li', {}, el('button', {
        type: 'button', class: 'm-opt', 'data-q': q.no, 'data-n': i + 1,
        'aria-pressed': S.ans[q.no] === i + 1 ? 'true' : 'false',
        onclick: () => mark(q.no, i + 1),
      }, el('span', { class: 'm-opt-n', text: `(${i + 1})` }), el('span', { text: o }))));
    });
    return el('article', { class: `m-q${q.lang === 'hi' ? ' m-hi' : ''}`, id: `q-${q.no}`, lang: q.lang || null },
      el('div', { class: 'm-q-head' }, el('span', { class: 'm-q-no', text: `${q.no}.` }), el('p', { class: 'm-q-text', text: q.q })),
      opts);
  }

  function buildOmr() {
    const grid = $('#omr-grid');
    const kids = [];
    PARTS.forEach((p) => {
      kids.push(el('div', { class: 'm-omr-sec', text: `${p.label} · ${p.range}` }));
      for (let n = p.from; n <= p.to; n++) {
        kids.push(el('div', { class: 'm-row' },
          el('button', { type: 'button', class: 'm-row-no', text: String(n), 'aria-label': `Go to question ${n}`, onclick: () => goTo(n) }),
          [1, 2, 3, 4].map((k) => el('button', {
            type: 'button', class: 'm-bub', 'data-q': n, 'data-n': k, text: String(k),
            'aria-label': `Question ${n}, option ${k}`, 'aria-pressed': S.ans[n] === k ? 'true' : 'false',
            onclick: () => mark(n, k),
          }))));
      }
    });
    grid.replaceChildren(...kids);
    paintCount();
  }

  function mark(no, n) {
    if (S.submitted) return;
    S.ans[no] = S.ans[no] === n ? 0 : n; // tapping the darkened bubble again clears it
    if (!S.ans[no]) delete S.ans[no];
    save();
    document.querySelectorAll(`[data-q="${no}"]`).forEach((b) => b.setAttribute('aria-pressed', S.ans[no] === +b.dataset.n ? 'true' : 'false'));
    paintCount();
  }

  function paintCount() {
    const n = answeredCount();
    $('#omr-count').textContent = `${n} / 150`;
    $('#fab-count').textContent = `${n}/150`;
  }

  function goTo(no) {
    const i = PARTS.findIndex((p) => no >= p.from && no <= p.to);
    if (i !== part) renderPart(i);
    document.body.classList.remove('omr-open');
    $('#omr-open').setAttribute('aria-expanded', 'false');
    const t = document.getElementById(`q-${no}`);
    if (t) {
      t.scrollIntoView({ block: 'start', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      t.classList.add('flash');
      setTimeout(() => t.classList.remove('flash'), 1200);
    }
  }

  $('#omr-open').addEventListener('click', () => { document.body.classList.add('omr-open'); $('#omr-open').setAttribute('aria-expanded', 'true'); });
  $('#omr-close').addEventListener('click', () => { document.body.classList.remove('omr-open'); $('#omr-open').setAttribute('aria-expanded', 'false'); });
  $('#btn-submit').addEventListener('click', () => submit(false));

  function submit(auto) {
    if (S.submitted) return;
    const left = 150 - answeredCount();
    if (!auto && !window.confirm(left ? `Submit now? ${left} question${left === 1 ? ' is' : 's are'} still blank (no negative marking, so guess them first).` : 'Submit the test now?')) return;
    clearInterval(tickTimer);
    S.submitted = true;
    S.submittedAt = new Date().toISOString();
    save();
    renderResult(auto);
    show('result');
  }

  window.addEventListener('beforeunload', () => { if (S.started && !S.submitted) save(); });

  // ---------------------------------------------------------------- result
  function renderResult(auto) {
    const right = (q) => S.ans[q.no] === q.answer;
    const total = Q.filter(right).length;
    const blank = Q.filter((q) => !S.ans[q.no]).length;
    const rows = SECTIONS.map((s) => {
      const qs = Q.filter((q) => s.codes.includes(q.subject));
      const r = qs.filter(right).length;
      const w = qs.filter((q) => S.ans[q.no] && !right(q)).length;
      return el('tr', {},
        el('td', { style: s.sub ? 'padding-left:22px;color:var(--text-muted)' : 'font-weight:600', text: s.label }),
        el('td', { class: 'num', text: `${r} / ${qs.length}` }),
        el('td', { class: 'num', text: String(w) }),
        el('td', { class: 'num', text: String(qs.length - r - w) }));
    });

    const filterBtns = [['all', 'All 150'], ['wrong', 'Wrong'], ['blank', 'Not answered'], ['right', 'Right']];
    let filter = 'wrong';
    const list = el('div', { class: 'm-qs' });
    const bar = el('div', { class: 'm-review-filter', role: 'group', 'aria-label': 'Show questions' });
    const paintList = () => {
      bar.replaceChildren(...filterBtns.map(([k, label]) => el('button', {
        type: 'button', 'aria-pressed': k === filter ? 'true' : 'false', text: label,
        onclick: () => { filter = k; paintList(); },
      })));
      const keep = Q.filter((q) => {
        if (filter === 'wrong') return S.ans[q.no] && !right(q);
        if (filter === 'blank') return !S.ans[q.no];
        if (filter === 'right') return right(q);
        return true;
      });
      const kids = [];
      let lastPassage = null;
      for (const q of keep) {
        if (q.passage && q.passage !== lastPassage) {
          const ps = D.passages[q.passage];
          kids.push(el('details', { class: `m-passage${ps.lang === 'hi' ? ' m-hi' : ''}`, lang: ps.lang || null },
            el('summary', { text: ps.title }), el('div', { class: 'm-passage-text', text: ps.text })));
        }
        lastPassage = q.passage || null;
        kids.push(reviewBlock(q));
      }
      if (!kids.length) kids.push(el('p', { class: 'm-muted', text: 'Nothing here.' }));
      list.replaceChildren(...kids);
    };

    function reviewBlock(q) {
      const mine = S.ans[q.no];
      const opts = el('ol', { class: 'm-opts' });
      q.options.forEach((o, i) => {
        const n = i + 1;
        const cls = n === q.answer ? ' right' : (n === mine ? ' wrong' : '');
        opts.append(el('li', {}, el('div', { class: `m-opt${cls}` },
          el('span', { class: 'm-opt-n', text: `(${n})` }), el('span', { text: o }),
          n === mine ? el('span', { class: 'm-tag', text: 'your answer' }) : null)));
      });
      const state = !mine ? 'Not answered' : (mine === q.answer ? 'Right' : 'Wrong');
      return el('article', { class: `m-q m-rev ${!mine ? '' : (mine === q.answer ? 'ok' : 'bad')}${q.lang === 'hi' ? ' m-hi' : ''}`, lang: q.lang || null },
        el('div', { class: 'm-q-head' }, el('span', { class: 'm-q-no', text: `${q.no}.` }), el('p', { class: 'm-q-text', text: q.q }), el('span', { class: 'm-tag', text: `${state} · ${q.topic}` })),
        opts,
        el('div', { class: 'm-why' }, el('strong', { text: `Answer (${q.answer}). ` }), q.why));
    }

    const pass = total >= PASS;
    const usedMs = Math.min(S.elapsed, TOTAL_MS);
    scrResult.replaceChildren(el('div', { class: 'm-card m-result' },
      el('h1', { text: auto ? 'Time is up: your result' : 'Your result' }),
      el('div', { class: 'm-score' },
        el('span', { class: `m-score-num ${pass ? 'pass' : 'fail'}`, text: `${total} / 150` }),
        el('span', { class: 'm-score-note', text: pass ? `Above the pass line of ${PASS} (60%). Keep it there.` : `${PASS - total} short of the pass line of ${PASS} (60%).` })),
      el('p', { class: 'm-muted', text: `Time used ${fmt(usedMs)} · ${blank} left blank${blank ? ': in the real exam guess every blank, there is no negative marking' : ''}.` }),
      el('table', { class: 'm-sec-table' },
        el('thead', {}, el('tr', {}, el('th', { text: 'Section' }), el('th', { style: 'text-align:right', text: 'Right' }), el('th', { style: 'text-align:right', text: 'Wrong' }), el('th', { style: 'text-align:right', text: 'Blank' }))),
        el('tbody', {}, rows)),
      el('div', { class: 'm-actions' },
        el('a', { class: 'm-btn m-btn-primary', href: '../#/', text: 'Back to the site', style: 'text-decoration:none' }),
        el('button', { type: 'button', class: 'm-btn', text: 'Retake the mock', onclick: () => { if (window.confirm('Clear this attempt and start again?')) { S = fresh(); save(); startTest(); } } })),
      el('h2', { text: 'Review with explanations' }),
      bar, list));
    paintList();
  }

  // ---------------------------------------------------------------- boot
  renderStart();
  if (S.submitted && location.hash === '#result') { renderResult(); show('result'); } else show('start');
})();
