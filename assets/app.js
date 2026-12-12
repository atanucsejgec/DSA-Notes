// DSA Notes — shared page logic (no build step, no libraries)
(function () {
  'use strict';
  const body = document.body;
  const ROOT = body.dataset.root || '.';
  const CURRENT = Number(body.dataset.sec || 0);
  const READ_KEY = 'dsaNotesRead';
  const THEME_KEY = 'dsaNotesTheme';

  // ---------- storage helpers ----------
  const readSet = () => { try { return new Set(JSON.parse(localStorage.getItem(READ_KEY) || '[]')); } catch { return new Set(); } };
  const saveRead = (s) => localStorage.setItem(READ_KEY, JSON.stringify([...s]));
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // ---------- theme ----------
  const savedTheme = localStorage.getItem(THEME_KEY) ||
    (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  document.documentElement.dataset.theme = savedTheme;
  function toggleTheme() {
    const t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = t;
    localStorage.setItem(THEME_KEY, t);
  }

  // ---------- C / C++ syntax highlighting (one line at a time; block comments tracked) ----------
  const KW = new Set('auto break case catch class const constexpr continue default delete do else enum explicit extern for friend goto if inline namespace new nullptr operator private protected public return sizeof static struct switch template this throw try typedef typename union using virtual volatile while true false NULL'.split(' '));
  const TY = new Set('int char float double void long short unsigned signed bool string vector map set unordered_map unordered_set pair queue stack priority_queue deque list size_t FILE'.split(' '));
  const BI = new Set('printf scanf malloc calloc realloc free cout cin endl std strlen strcpy strcmp max min swap sort abs pow sqrt'.split(' '));
  const TOKEN = /(\/\/.*$)|(\/\*.*?(?:\*\/|$))|(^\s*#\s*\w+(?:\s*<[^>]*>)?)|("(?:\\.|[^"\\])*"?|'(?:\\.|[^'\\])*'?)|(\b\d+(?:\.\d+)?[fFlLuU]*\b)|([A-Za-z_]\w*)(?=\s*\()|([A-Za-z_]\w*)/g;
  function highlightLine(line, state) {
    let out = '', last = 0, m;
    if (state.inCom) {
      const end = line.indexOf('*/');
      if (end < 0) return `<span class="tk-com">${esc(line)}</span>`;
      out = `<span class="tk-com">${esc(line.slice(0, end + 2))}</span>`;
      line = line.slice(end + 2); state.inCom = false;
    }
    TOKEN.lastIndex = 0;
    while ((m = TOKEN.exec(line))) {
      out += esc(line.slice(last, m.index));
      const t = m[0];
      let cls = '';
      if (m[1]) cls = 'com';
      else if (m[2]) { cls = 'com'; if (!t.endsWith('*/') || t.length < 4) state.inCom = true; }
      else if (m[3]) cls = 'pp';
      else if (m[4]) cls = 'str';
      else if (m[5]) cls = 'num';
      else if (m[6]) cls = KW.has(t) ? 'kw' : TY.has(t) ? 'ty' : BI.has(t) ? 'bi' : 'fn';
      else if (m[7]) cls = KW.has(t) ? 'kw' : TY.has(t) ? 'ty' : BI.has(t) ? 'bi' : '';
      out += cls ? `<span class="tk-${cls}">${esc(t)}</span>` : esc(t);
      last = m.index + t.length;
    }
    return out + esc(line.slice(last));
  }

  window.DSA = { highlightLine };

  // ---------- code blocks → VS Code-like editor ----------
  function buildEditors() {
    document.querySelectorAll('.content pre.code').forEach((pre) => {
      const src = pre.textContent.replace(/^\n/, '').replace(/\s+$/, '');
      const file = pre.dataset.file || (pre.dataset.lang === 'shell' ? 'terminal' : 'main.cpp');
      const lang = pre.dataset.lang || (/\.(c|cpp|h|hpp)$/.test(file) ? 'c' : 'shell');
      const st = { inCom: false };
      pre.innerHTML = src.split('\n').map((l) => `<span class="ln">${lang === 'c' ? highlightLine(l, st) : esc(l)}</span>`).join('');
      const ed = document.createElement('div');
      ed.className = 'editor';
      const fcls = lang === 'c' ? (/\.c$/.test(file) ? 'file' : 'file cpp') : 'file term';
      ed.innerHTML = `<div class="editor-tab"><span class="${fcls}">${esc(file)}</span><span class="actions"></span></div>`;
      pre.replaceWith(ed);
      ed.appendChild(pre);
      const actions = ed.querySelector('.actions');

      const copy = document.createElement('button');
      copy.type = 'button'; copy.textContent = 'Copy';
      copy.addEventListener('click', async () => {
        try { await navigator.clipboard.writeText(src); copy.textContent = 'Copied'; }
        catch { copy.textContent = 'Select & copy'; }
        setTimeout(() => (copy.textContent = 'Copy'), 1500);
      });
      actions.appendChild(copy);

      const out = ed.nextElementSibling;
      if (out && out.matches('pre.output')) {
        const term = document.createElement('div');
        term.className = 'terminal';
        term.hidden = !out.hasAttribute('data-open');
        term.innerHTML = '<div class="terminal-head">TERMINAL</div>';
        out.replaceWith(term);
        term.appendChild(out);
        ed.appendChild(term);
        const run = document.createElement('button');
        run.type = 'button';
        const label = () => (run.textContent = term.hidden ? '▶ Show output' : 'Hide output');
        label();
        run.addEventListener('click', () => { term.hidden = !term.hidden; label(); });
        actions.prepend(run);
      }
    });
    // output shown on its own (no code above it): a plain terminal panel
    document.querySelectorAll('.content pre.output').forEach((out) => {
      if (out.closest('.terminal')) return;
      const box = document.createElement('div');
      box.className = 'editor';
      box.innerHTML = '<div class="terminal"><div class="terminal-head">TERMINAL</div></div>';
      out.replaceWith(box);
      box.firstChild.appendChild(out);
    });
  }

  // ---------- quizzes ----------
  function buildQuizzes() {
    const quizzes = document.querySelectorAll('.quiz');
    quizzes.forEach((qz) => {
      qz.querySelectorAll('ol.opts li').forEach((li) => {
        li.tabIndex = 0;
        const pick = () => {
          if (qz.classList.contains('answered')) return;
          qz.classList.add('answered');
          qz.querySelectorAll('ol.opts li').forEach((o) => { if (o.hasAttribute('data-correct')) o.classList.add('right'); });
          if (!li.hasAttribute('data-correct')) li.classList.add('wrong');
        };
        li.addEventListener('click', pick);
        li.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); } });
      });
    });
    const tools = document.querySelector('.quiz-tools');
    if (tools && quizzes.length) {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'icon-btn'; b.textContent = 'Show all answers';
      b.addEventListener('click', () => quizzes.forEach((qz) => {
        qz.classList.add('answered');
        qz.querySelectorAll('li[data-correct]').forEach((o) => o.classList.add('right'));
      }));
      const r = document.createElement('button');
      r.type = 'button'; r.className = 'icon-btn'; r.textContent = 'Reset quiz';
      r.style.marginLeft = '.5rem';
      r.addEventListener('click', () => quizzes.forEach((qz) => {
        qz.classList.remove('answered');
        qz.querySelectorAll('li').forEach((o) => o.classList.remove('right', 'wrong'));
      }));
      tools.append(b, r);
    }
  }

  // ---------- sidebar ----------
  const LEVELS = ['Foundations', 'Arrays & Matrices', 'Linked Lists', 'Stacks & Queues', 'Trees', 'Algorithms', 'Extras'];
  const dayUrl = (d) => `${ROOT}/${d.file}`;
  const pad = (n) => String(n).padStart(2, '0');

  function renderSidebar(days) {
    const side = document.getElementById('sidebar');
    if (!side) return;
    const read = readSet();
    const done = days.filter((d) => read.has(d.sec)).length;
    let html = `<div class="side-head"><a class="brand" href="${ROOT}/index.html">
        <svg class="brand-logo" viewBox="0 0 32 32" aria-hidden="true"><rect x="2" y="2" width="28" height="28" rx="6" fill="#2f6db5"/><circle cx="16" cy="9" r="3.2" fill="#f2c230"/><circle cx="9" cy="22" r="3.2" fill="#fff"/><circle cx="23" cy="22" r="3.2" fill="#fff"/><path d="M14.5 11.5 10.5 19.5M17.5 11.5l4 8" stroke="#f2c230" stroke-width="2"/></svg>
        DSA Notes</a>${CLOSE_BTN}</div>
      <div class="side-tools">
        <input id="day-search" type="search" placeholder="Search topics (Enter = all notes)" aria-label="Search topics; press Enter to search all notes">
        <button class="icon-btn" id="theme-btn" type="button" aria-label="Switch light or dark theme">◐</button>
      </div>
      <div class="progress-line">${done} of ${days.length} sections read</div>
      <div class="progress-bar"><span style="width:${days.length ? (done / days.length) * 100 : 0}%"></span></div>
      <a class="side-link" href="${ROOT}/visual.html">🎬 Visual algorithms (step by step)</a>
      <a class="side-link" href="${ROOT}/revise.html">🔁 Revision quiz (all sections)</a>
      <a class="side-link" href="${ROOT}/search.html">🔎 Search all notes</a>
      <a class="side-link" href="${ROOT}/cheatsheets.html">📄 All cheat sheets (printable)</a>`;
    for (const lvl of LEVELS) {
      const group = days.filter((d) => d.part === lvl);
      if (!group.length) continue;
      html += `<div class="level">${esc(lvl)}</div><ul class="day-list">` +
        group.map((d) => `<li class="${read.has(d.sec) ? 'read' : ''}" data-search="${esc((d.title + ' section ' + d.sec + ' ' + (d.tags || '')).toLowerCase())}">
          <a href="${dayUrl(d)}"${d.sec === CURRENT ? ' aria-current="page"' : ''}><span class="day-num">${pad(d.sec)}</span><span>${esc(d.title)}</span></a></li>`).join('') +
        '</ul>';
    }
    html += '<nav class="toc" id="toc" aria-label="On this page"></nav>';
    side.innerHTML = html;

    document.getElementById('theme-btn').addEventListener('click', toggleTheme);
    document.getElementById('day-search').addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && e.target.value.trim()) location.href = `${ROOT}/search.html?q=${encodeURIComponent(e.target.value.trim())}`;
    });
    document.getElementById('day-search').addEventListener('input', (e) => {
      const q = e.target.value.trim().toLowerCase();
      side.querySelectorAll('.day-list li').forEach((li) => { li.hidden = q && !li.dataset.search.includes(q); });
    });
    buildToc();
  }

  function buildToc() {
    const toc = document.getElementById('toc');
    const heads = [...document.querySelectorAll('.content h2[id]')];
    if (!toc || !heads.length) { toc && toc.remove(); return; }
    toc.innerHTML = '<div class="level">On this page</div>' + heads.map((h) => `<a href="#${h.id}">${esc(h.textContent)}</a>`).join('');
    const links = [...toc.querySelectorAll('a')];
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) links.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id));
      });
    }, { rootMargin: '0px 0px -70% 0px' });
    heads.forEach((h) => io.observe(h));
  }

  // ---------- pager + read button on day pages ----------
  function renderPager(days) {
    const main = document.querySelector('.content');
    if (!CURRENT || !main) return;
    const i = days.findIndex((d) => d.sec === CURRENT);
    const btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'read-btn';
    const label = () => {
      const r = readSet().has(CURRENT);
      btn.classList.toggle('done', r);
      btn.textContent = r ? '✓ Marked as read' : 'Mark this section as read';
    };
    label();
    btn.addEventListener('click', () => {
      const s = readSet();
      s.has(CURRENT) ? s.delete(CURRENT) : s.add(CURRENT);
      saveRead(s); label(); renderSidebar(days);
    });
    const cur = days[i];
    if (cur && /sections\/s\d\d\.html$/.test(cur.file)) {
      const sec = cur.file.match(/s\d\d/)[0];
      const code = document.createElement('p');
      code.className = 'code-link';
      code.innerHTML = `📁 All programs of this section as files for VS Code: <a href="https://github.com/atanucsejgec/DSA-Notes/tree/main/code/${sec}">code/${sec}</a>`;
      main.appendChild(code);
    }
    main.appendChild(btn);
    const prev = days[i - 1], next = days[i + 1];
    const nav = document.createElement('nav');
    nav.className = 'pager';
    nav.innerHTML = (prev ? `<a class="prev" href="${dayUrl(prev)}"><small>Previous</small>${prev.sec}. ${esc(prev.title)}</a>` : '<span></span>') +
      (next ? `<a class="next" href="${dayUrl(next)}"><small>Next</small>${next.sec}. ${esc(next.title)}</a>` : '');
    main.appendChild(nav);
  }

  // ---------- home page ----------
  function renderHome(days) {
    const grid = document.getElementById('grid100');
    if (grid) {
      const read = readSet();
      grid.innerHTML = days.map((d) => `<a href="${dayUrl(d)}" class="${read.has(d.sec) ? 'read' : ''}" title="${esc(d.part)}"><b>${pad(d.sec)} · ${esc(d.part)}</b>${esc(d.title)}</a>`).join('');
    }
    const sc = document.getElementById('solved-total');
    if (sc) sc.textContent = solvedSet().size;
    const list = document.getElementById('home-list');
    if (list) {
      list.innerHTML = days.map((d) => `<li><a href="${dayUrl(d)}"><span>${pad(d.sec)}</span><b>${esc(d.title)}</b></a></li>`).join('') ||
        '<li>No sections yet.</li>';
    }
  }

  // ---------- sidebar show / hide (wide: collapse beside the page, remembered; phone: slide-in menu) ----------
  const CLOSE_BTN = '<button class="icon-btn side-close" type="button" aria-label="Hide the sidebar" title="Hide the sidebar (Esc on phones)">✕</button>';
  const SIDE_KEY = 'dsaNotesSideClosed';
  const sideGet = () => { try { return localStorage.getItem(SIDE_KEY); } catch { return null; } };
  const sideSet = (v) => { try { localStorage.setItem(SIDE_KEY, v); } catch { /* private mode */ } };
  function buildMenu() {
    const b = document.createElement('button');
    b.className = 'icon-btn menu-btn'; b.type = 'button'; b.textContent = '☰ Topics';
    b.setAttribute('aria-controls', 'sidebar'); b.setAttribute('aria-label', 'Show the sidebar');
    const small = matchMedia('(max-width: 900px)');
    const setHidden = (hide) => { body.classList.toggle('side-closed', hide); sideSet(hide ? '1' : '0'); };
    if (sideGet() === '1') {
      body.classList.add('side-closed', 'no-anim');                 // restore without animating on page load
      requestAnimationFrame(() => requestAnimationFrame(() => body.classList.remove('no-anim')));
    }
    const close = () => (small.matches ? body.classList.remove('menu-open') : setHidden(true));
    b.addEventListener('click', () => (small.matches ? body.classList.toggle('menu-open') : setHidden(false)));
    body.appendChild(b);
    document.addEventListener('click', (e) => {
      if (e.target.closest('.side-close')) { close(); return; }
      if (body.classList.contains('menu-open') && (!e.target.closest('.sidebar, .menu-btn'))) body.classList.remove('menu-open');
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && body.classList.contains('menu-open')) { body.classList.remove('menu-open'); b.focus(); }
    });
  }



  // ---------- problem tables: a "solved" tick per problem (stored in the browser) ----------
  const SOLVED_KEY = 'dsaSolved';
  const solvedSet = () => { try { return new Set(JSON.parse(localStorage.getItem(SOLVED_KEY) || '[]')); } catch { return new Set(); } };
  function buildProblems() {
    document.querySelectorAll('.content table.problems').forEach((t) => {
      const rows = [...t.querySelectorAll('tr')];
      rows.forEach((tr, i) => {
        const link = tr.querySelector('a[href]');
        const cell = document.createElement(i === 0 && !link ? 'th' : 'td');
        cell.className = 'solved-cell';
        if (i === 0 && !link) { cell.textContent = '✓'; cell.title = 'Solved'; tr.prepend(cell); return; }
        if (link) {
          const key = link.href.replace(/\/+$/, '');
          const box = document.createElement('input');
          box.type = 'checkbox';
          box.setAttribute('aria-label', 'Solved: ' + link.textContent);
          box.checked = solvedSet().has(key);
          tr.classList.toggle('solved', box.checked);
          box.addEventListener('change', () => {
            const s = solvedSet();
            box.checked ? s.add(key) : s.delete(key);
            localStorage.setItem(SOLVED_KEY, JSON.stringify([...s]));
            tr.classList.toggle('solved', box.checked);
            updateCount(t);
          });
          cell.appendChild(box);
        }
        tr.prepend(cell);
      });
      const note = document.createElement('p');
      note.className = 'solved-count';
      t.after(note);
      updateCount(t);
    });
  }
  function updateCount(t) {
    const boxes = [...t.querySelectorAll('input[type=checkbox]')];
    const n = boxes.filter((b) => b.checked).length;
    const note = t.nextElementSibling;
    if (note && note.classList.contains('solved-count')) note.textContent = `Solved ${n} of ${boxes.length} · total solved on the site: ${solvedSet().size}`;
  }

  // ---------- section pages: links to the 🎬 Visual lessons of this section ----------
  function buildWatch() {
    if (!CURRENT) return;
    fetch(`${ROOT}/visual/index.json`, { cache: 'no-cache' }).then((r) => (r.ok ? r.json() : [])).then((all) => {
      const mine = all.filter((l) => l.sec === CURRENT);
      const learn = document.querySelector('.content .learn');
      if (!mine.length || !learn) return;
      const box = document.createElement('div');
      box.className = 'box info vz-watch';
      box.innerHTML = `<span class="box-title">🎬 Watch it step by step</span><p>See the code of this section run line by line, with your own input: ` +
        mine.map((l) => `<a href="${ROOT}/visual.html#${encodeURIComponent(l.id)}">${esc(l.title)}</a>`).join(' · ') + '</p>';
      learn.after(box);
    }).catch(() => {});
  }

  // ---------- start ----------
  buildWatch();
  buildEditors();
  buildQuizzes();
  buildProblems();
  buildMenu();
  fetch(`${ROOT}/sections.json`, { cache: 'no-cache' })
    .then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then((days) => {
      days.sort((a, b) => a.sec - b.sec);
      renderSidebar(days); renderPager(days); renderHome(days);
    })
    .catch(() => {
      const side = document.getElementById('sidebar');
      if (side) side.innerHTML = `<div class="side-head"><a class="brand" href="${ROOT}/index.html">DSA Notes</a>${CLOSE_BTN}</div>
        <p class="progress-line">The topic list could not load. Open the site through a web server (for example the live site or <code>python3 -m http.server</code> in the repo folder), not as a file.</p>`;
      buildToc();
    });
})();
