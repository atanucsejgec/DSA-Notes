/* 🎬 Visual algorithms: page + step player. Lessons register with VIS.add (assets/visual-core.js). */
(function () {
  'use strict';
  const VIS = window.VIS;
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function fmt(text) {
    const codes = [];
    let t = String(text || '').replace(/`([^`]+)`/g, (m, c) => { codes.push(c); return `\u0002${codes.length - 1}\u0002`; });
    t = esc(t).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    return t.replace(/\u0002(\d+)\u0002/g, (m, i) => `<code>${esc(codes[+i])}</code>`);
  }
  const hiLine = (window.DSA && window.DSA.highlightLine) || ((l) => esc(l));
  const SPEEDS = { slow: 2600, normal: 1400, fast: 650 };

  // ---------------------------------------------------------------- pictures
  const ptrText = (ptr, at) => Object.keys(ptr).filter((k) => ptr[k] !== null && ptr[k] !== undefined && String(ptr[k]) === String(at));

  function viewArray(v, vi) {
    const n = v.a.length, idx = [];
    const ptrIdx = Object.values(v.ptr).filter((x) => typeof x === 'number');
    const lo = Math.min(0, ...ptrIdx.map((x) => x - v.from)), hi = Math.max(n - 1, ...ptrIdx.map((x) => x - v.from));
    for (let i = lo; i <= hi; i++) idx.push(i);
    const cols = idx.map((i) => {
      const real = i >= 0 && i < n, at = i + v.from;
      const names = ptrText(v.ptr, at);
      const key = real ? (v.keys ? v.keys[i] : 'i' + i) : 'g' + i;
      const val = real ? v.a[i] : '';
      const cls = real ? v.cls[at] || '' : 'ghost';      // cls is keyed by the real index (from + i)
      return `<div class="va-col">
        <div class="va-ptr">${names.length ? `<span>${names.map(esc).join(', ')}</span><b>↓</b>` : ''}</div>
        <div class="va-cell ${cls}${real && (val === null || val === '') ? ' empty' : ''}" data-k="${vi}|${esc(key)}">${real && val !== null ? esc(val) : ''}</div>
        <div class="va-idx">${real ? at : ''}</div></div>`;
    }).join('');
    return `<div class="va">${cols}</div>`;
  }

  function viewStack(v, vi) {
    const items = v.items.map((x, i) => `<div class="vs-item ${v.cls[i] || ''}" data-k="${vi}|${esc(v.keys ? v.keys[i] : 's' + i)}">${esc(x)}${i === v.items.length - 1 ? '<span class="vs-top">← top</span>' : ''}</div>`).reverse().join('');
    return `<div class="vs">${items || '<div class="vs-empty">empty</div>'}<div class="vs-base"></div></div>`;
  }

  function viewCalls(v) {
    const fr = v.frames.map((f, i) => `<div class="vc-frame${i === v.frames.length - 1 ? ' top' : ''}">${esc(f)}</div>`).reverse().join('');
    const done = v.done.length ? `<div class="vc-done">${v.done.map((d) => `<span>${esc(d)}</span>`).join('')}</div>` : '';
    return `<div class="vc">${fr || '<div class="vs-empty">no calls</div>'}</div>${done}`;
  }

  function viewTable(v) {
    const head = `<tr>${v.cols.map((c) => `<th>${esc(c)}</th>`).join('')}</tr>`;
    const body = v.rows.map((r, ri) => `<tr class="${v.rcls[ri] || ''}">${r.map((x, ci) => {
      const tag = v.rowHead && ci === 0 ? 'th' : 'td';
      return `<${tag} class="${v.ccls[ri + ',' + ci] || ''}">${x === null ? '' : esc(x)}</${tag}>`;
    }).join('')}</tr>`).join('');
    return `<div class="vt-wrap"><table class="vt">${head}${body}</table></div>`;
  }

  // nodes laid out on a canvas: html nodes (animated) over an svg of edges
  function canvas(w, h, svg, nodes) {
    return `<div class="vn-canvas" style="width:${w}px;height:${h}px">
      <svg class="vn-svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true">
        <defs><marker id="vah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" class="vn-head"/></marker></defs>${svg}</svg>${nodes}</div>`;
  }

  function viewList(v, vi) {
    const NW = 66, NH = 34, GAP = 38, X0 = 10, Y0 = 46, ROWH = 92;
    const pos = {};
    v.order.forEach((id, i) => { pos[id] = [i, 0]; });
    Object.entries(v.at).forEach(([id, p]) => { pos[id] = p; });
    const xy = (id) => { const p = pos[id]; return [X0 + p[0] * (NW + GAP), Y0 + p[1] * ROWH]; };
    const ids = Object.keys(pos).filter((id) => v.nodes[id]);
    let maxS = 0, maxR = 0;
    ids.forEach((id) => { maxS = Math.max(maxS, pos[id][0]); maxR = Math.max(maxR, pos[id][1]); });
    const W = X0 * 2 + (maxS + 1) * NW + maxS * GAP + 30, H = Y0 + (maxR + 1) * ROWH - 10;
    let svg = '';
    const link = (a, b, cls, below) => {
      const [ax, ay] = xy(a), [bx, by] = xy(b);
      const sx = ax + NW - 12, sy = ay + NH / 2;
      if (pos[b][1] === pos[a][1] && bx > ax) return `<path d="M${sx} ${sy} H${bx - 2}" class="vn-edge ${cls}" marker-end="url(#vah)"/>`;
      if (pos[b][1] === pos[a][1]) {          // pointing back: curve under (or over) the row
        const dy = below ? NH + 26 : -26, yy = below ? ay + NH : ay;
        return `<path d="M${sx} ${below ? ay + NH : ay} C${sx} ${yy + dy}, ${bx + NW / 2} ${yy + dy}, ${bx + NW / 2} ${below ? by + NH + 2 : by - 2}" class="vn-edge ${cls}" marker-end="url(#vah)"/>`;
      }
      const tx = bx + NW / 2, ty = by > ay ? by - 2 : by + NH + 2;
      return `<path d="M${sx} ${sy} C${sx + 30} ${sy}, ${tx} ${(sy + ty) / 2}, ${tx} ${ty}" class="vn-edge ${cls}" marker-end="url(#vah)"/>`;
    };
    ids.forEach((id) => {
      const n = v.nodes[id];
      if (n.next !== null && n.next !== undefined && pos[n.next]) svg += link(id, n.next, '', true);
      if (v.prev && n.prev !== null && n.prev !== undefined && pos[n.prev]) svg += link(id, n.prev, 'prev', false);
    });
    const html = ids.map((id) => {
      const n = v.nodes[id], [x, y] = xy(id);
      const names = ptrText(v.ptr, id);
      const isNull = n.next === null || n.next === undefined || !pos[n.next];
      return `<div class="vl-node ${v.cls[id] || ''}" data-k="${vi}|${esc(id)}" style="left:${x}px;top:${y}px;width:${NW}px;height:${NH}px">
          <span class="vl-data">${esc(n.v)}</span><span class="vl-next">${isNull ? '<i>/</i>' : ''}</span>
          ${names.length ? `<span class="vn-ptr">${names.map(esc).join(', ')}<b>↓</b></span>` : ''}</div>`;
    }).join('');
    return canvas(W, H, svg, html);
  }

  function treeLayout(v) {
    const pos = {}, order = [];
    let maxD = 0;
    const walk = (id, d) => {
      if (id === null || id === undefined || !v.nodes[id]) return;
      walk(v.nodes[id].l, d + 1);
      pos[id] = [order.length, d]; order.push(id); maxD = Math.max(maxD, d);
      walk(v.nodes[id].r, d + 1);
    };
    walk(v.root, 0);
    return { pos, count: order.length, maxD };
  }
  function viewTree(v, vi) {
    const R = 19, DX = 44, DY = 62, X0 = 30, Y0 = 40;
    const { pos, count, maxD } = treeLayout(v);
    const W = Math.max(120, X0 * 2 + (count - 1) * DX), H = Y0 + maxD * DY + 44;
    const c = (id) => [X0 + pos[id][0] * DX, Y0 + pos[id][1] * DY];
    let svg = '', html = '';
    Object.keys(pos).forEach((id) => {
      const n = v.nodes[id], [x, y] = c(id);
      for (const ch of [n.l, n.r]) if (ch !== null && ch !== undefined && pos[ch]) {
        const [x2, y2] = c(ch); svg += `<line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}" class="vn-edge"/>`;
      }
      const names = ptrText(v.ptr, id);
      html += `<div class="vtr-node ${v.cls[id] || ''}" data-k="${vi}|${esc(id)}" style="left:${x - R}px;top:${y - R}px">${esc(n.v)}
        ${v.tag[id] !== undefined ? `<span class="vtr-tag">${esc(v.tag[id])}</span>` : ''}
        ${names.length ? `<span class="vn-ptr">${names.map(esc).join(', ')}<b>↓</b></span>` : ''}</div>`;
    });
    if (!count) html = '<div class="vs-empty" style="position:static">empty tree</div>';
    return canvas(W, count ? H : 50, svg, html);
  }

  function viewGraph(v, vi) {
    const R = 17, P = 26;
    const xs = v.nodes.map((n) => n.x), ys = v.nodes.map((n) => n.y);
    const mx = Math.min(...xs), my = Math.min(...ys);   // drop empty space left of / above the drawing
    const W = Math.max(...xs) - mx + P * 2 + 10, H = Math.max(...ys) - my + P * 2 + 14;
    const at = {}; v.nodes.forEach((n) => { at[n.id] = [n.x - mx + P, n.y - my + P]; });
    const ek = (e) => (v.directed ? `${e.u}-${e.v}` : [e.u, e.v].sort().join('-'));
    let svg = '';
    v.edges.forEach((e) => {
      const [x1, y1] = at[e.u], [x2, y2] = at[e.v];
      const cls = v.ecls[ek(e)] || v.ecls[`${e.u}-${e.v}`] || '';
      const len = Math.hypot(x2 - x1, y2 - y1) || 1, ux = (x2 - x1) / len, uy = (y2 - y1) / len;
      svg += `<line x1="${x1 + ux * R}" y1="${y1 + uy * R}" x2="${x2 - ux * (R + 2)}" y2="${y2 - uy * (R + 2)}" class="vn-edge ${cls}" ${v.directed ? 'marker-end="url(#vah)"' : ''}/>`;
      if (e.w !== undefined && e.w !== null) {
        const mx = (x1 + x2) / 2 - uy * 11, my = (y1 + y2) / 2 + ux * 11;
        svg += `<text x="${mx}" y="${my + 4}" class="vn-w ${cls}" text-anchor="middle">${esc(e.w)}</text>`;
      }
    });
    const html = v.nodes.map((n) => {
      const [x, y] = at[n.id];
      return `<div class="vtr-node ${v.ncls[n.id] || ''}" data-k="${vi}|${esc(n.id)}" style="left:${x - R}px;top:${y - R}px;width:${2 * R}px;height:${2 * R}px">${esc(n.label ?? n.id)}
        ${v.tag[n.id] !== undefined ? `<span class="vtr-tag">${esc(v.tag[n.id])}</span>` : ''}</div>`;
    }).join('');
    return canvas(W, H, svg, html);
  }

  function viewHtml(v, vi) {
    let body = '';
    if (v.kind === 'array') body = viewArray(v, vi);
    else if (v.kind === 'stack') body = viewStack(v, vi);
    else if (v.kind === 'calls') body = viewCalls(v);
    else if (v.kind === 'table') body = viewTable(v);
    else if (v.kind === 'list') body = viewList(v, vi);
    else if (v.kind === 'tree') body = viewTree(v, vi);
    else if (v.kind === 'graph') body = viewGraph(v, vi);
    else if (v.kind === 'note') body = `<div class="vz-notebox">${fmt(v.text)}</div>`;
    return `<div class="vz-view vz-${v.kind}">${v.title ? `<div class="vz-vtitle">${fmt(v.title)}</div>` : ''}${body}${v.note ? `<div class="vz-vnote">${fmt(v.note)}</div>` : ''}</div>`;
  }

  // ---------------------------------------------------------------- player
  let active = null;

  function player(root, lesson) {
    if (active) active.destroy();
    let inp = JSON.parse(JSON.stringify(lesson.input));
    let tr = null, cur = 0, timer = null, playing = false, counts = [];
    const speedKey = 'dsaVisSpeed';
    root.innerHTML = `
      <div class="vz-player" tabindex="0" aria-label="Step player. Left and right arrow keys move, space plays.">
        <div class="vz-main">
          <div class="vz-left">
            <div class="vz-codewrap"><div class="vz-codetab"><span>${esc(lesson.file || (lesson.lang === 'cpp' ? 'main.cpp' : 'main.c'))}</span><span class="vz-legend"><i class="lg-on"></i> running now <i class="lg-cnt">×3</i> times run so far</span></div><div class="vz-code"></div></div>
          </div>
          <div class="vz-right">
            <div class="vz-say" aria-live="polite"></div>
            <div class="vz-vars"></div>
            <div class="vz-stage"></div>
            <div class="vz-outwrap" hidden><div class="vz-outtab">Output</div><pre class="vz-out"></pre></div>
          </div>
        </div>
        <div class="vz-controls">
          <button type="button" class="vz-btn" data-act="first" aria-label="First step">⏮</button>
          <button type="button" class="vz-btn" data-act="prev" aria-label="Previous step">◀</button>
          <button type="button" class="vz-btn vz-play" data-act="play">▶ Play</button>
          <button type="button" class="vz-btn" data-act="next" aria-label="Next step">▶</button>
          <button type="button" class="vz-btn" data-act="last" aria-label="Last step">⏭</button>
          <input type="range" class="vz-range" min="0" value="0" aria-label="Step">
          <span class="vz-count"></span>
          <select class="vz-speed" aria-label="Speed"><option value="slow">Slow</option><option value="normal">Normal</option><option value="fast">Fast</option></select>
        </div>
      </div>
      <form class="vz-input">
        <span class="vz-input-title">✏️ Your own input</span>
        ${(lesson.fields || []).map((f) => `<label>${esc(f.label)} <input name="${esc(f.name)}" value="${esc(VIS.fieldText(f, inp[f.name]))}" ${f.type === 'array' ? 'class="wide"' : ''} spellcheck="false" autocomplete="off"></label>`).join('')}
        <button type="submit" class="vz-btn">Run it</button>
        ${lesson.random ? '<button type="button" class="vz-btn ghost" data-act="random">🎲 Random</button>' : ''}
        <button type="button" class="vz-btn ghost" data-act="default">Reset</button>
        <span class="vz-input-msg" role="status"></span>
      </form>`;

    const P = $('.vz-player', root), codeEl = $('.vz-code', root), sayEl = $('.vz-say', root), varsEl = $('.vz-vars', root);
    const stage = $('.vz-stage', root), outWrap = $('.vz-outwrap', root), outEl = $('.vz-out', root);
    const range = $('.vz-range', root), countEl = $('.vz-count', root), playBtn = $('.vz-play', root), speed = $('.vz-speed', root);
    const form = $('.vz-input', root), msg = $('.vz-input-msg', root);
    speed.value = localStorage.getItem(speedKey) || 'normal';
    speed.onchange = () => localStorage.setItem(speedKey, speed.value);

    function build() {
      tr = VIS.run(lesson, inp);
      counts = [];
      const c = new Map();
      tr.steps.forEach((s, i) => { s.lines.forEach((l) => c.set(l, (c.get(l) || 0) + 1)); counts[i] = new Map(c); });
      range.max = tr.steps.length - 1;
      outWrap.hidden = !tr.out;
      stepTo(0, false);
    }

    function drawCode(i) {
      const s = tr.steps[i], on = new Set(s.lines), cnt = counts[i];
      const st = { inCom: false };
      codeEl.innerHTML = tr.src.map((l, k) => {
        const n = k + 1, times = cnt.get(n);
        return `<div class="vz-line${on.has(n) ? ' on' : times ? ' ran' : ''}"><span class="vz-ln">${n}</span><span class="vz-src">${hiLine(l, st) || ' '}</span>${times ? `<span class="vz-cnt">×${times}</span>` : ''}</div>`;
      }).join('');
      const first = codeEl.querySelector('.vz-line.on');
      if (first) {                                   // keep the running line visible inside the code box only
        const box = codeEl.getBoundingClientRect(), r = first.getBoundingClientRect();
        if (r.top < box.top + 20 || r.bottom > box.bottom - 20) codeEl.scrollTop += r.top - box.top - box.height / 3;
      }
    }

    function stepTo(i, animate = true) {
      i = Math.max(0, Math.min(tr.steps.length - 1, i));
      const s = tr.steps[i], prevVars = i > 0 ? tr.steps[i - 1].vars : {};
      const before = new Map();
      if (animate) stage.querySelectorAll('[data-k]').forEach((el) => before.set(el.dataset.k, el.getBoundingClientRect()));
      cur = i;
      drawCode(i);
      sayEl.innerHTML = `<span class="vz-stepno">Step ${i + 1}/${tr.steps.length}</span> ${fmt(s.say)}`;
      const vk = Object.keys(s.vars);
      varsEl.innerHTML = vk.map((k) => {
        const val = s.vars[k], ch = i > 0 && JSON.stringify(prevVars[k]) !== JSON.stringify(val);
        return `<span class="vz-var${ch ? ' ch' : ''}"><b>${esc(k)}</b> = ${esc(val === null ? 'NULL' : Array.isArray(val) ? '{' + val.join(', ') + '}' : val)}</span>`;
      }).join('');
      varsEl.hidden = !vk.length;
      stage.innerHTML = s.views.map(viewHtml).join('');
      const room = stage.clientWidth - 24;               // shrink wide lists/trees/graphs to fit the panel
      stage.querySelectorAll('.vn-canvas').forEach((c) => { const w = parseFloat(c.style.width); if (w > room && room > 100) c.style.zoom = Math.max(0.55, room / w); });
      outEl.textContent = s.out;
      outEl.scrollTop = outEl.scrollHeight;
      if (animate) {
        stage.querySelectorAll('[data-k]').forEach((el) => {
          const old = before.get(el.dataset.k);
          if (!old) { el.classList.add('vz-enter'); return; }
          const now = el.getBoundingClientRect();
          const dx = old.left - now.left, dy = old.top - now.top;
          if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return;
          el.style.transition = 'none';
          el.style.transform = `translate(${dx}px, ${dy}px)`;
          requestAnimationFrame(() => requestAnimationFrame(() => {
            el.style.transition = 'transform .55s cubic-bezier(.22, 1, .36, 1)';
            el.style.transform = '';
          }));
        });
      }
      range.value = i;
      countEl.textContent = `${i + 1} / ${tr.steps.length}`;
      $('[data-act="prev"]', root).disabled = $('[data-act="first"]', root).disabled = i === 0;
      $('[data-act="next"]', root).disabled = $('[data-act="last"]', root).disabled = i === tr.steps.length - 1;
      if (playing) schedule();
    }

    function schedule() {
      clearTimeout(timer);
      if (cur >= tr.steps.length - 1) { setPlaying(false); return; }
      const base = SPEEDS[speed.value] || 1400;
      timer = setTimeout(() => stepTo(cur + 1), base + Math.min(1800, tr.steps[cur].say.length * (base / 160)));
    }
    function setPlaying(on) {
      playing = on;
      playBtn.textContent = on ? '⏸ Pause' : cur >= tr.steps.length - 1 ? '↺ Replay' : '▶ Play';
      playBtn.classList.toggle('on', on);
      if (on) { if (cur >= tr.steps.length - 1) stepTo(0); else schedule(); } else clearTimeout(timer);
    }

    P.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      const a = b.dataset.act;
      if (a === 'play') return setPlaying(!playing);
      setPlaying(false);
      if (a === 'prev') stepTo(cur - 1); else if (a === 'next') stepTo(cur + 1);
      else if (a === 'first') stepTo(0); else if (a === 'last') stepTo(tr.steps.length - 1);
    });
    range.addEventListener('input', () => { setPlaying(false); stepTo(Number(range.value), false); });
    const onKey = (e) => {
      if (e.target.closest('input, textarea, select') || e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); setPlaying(false); stepTo(cur + 1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); setPlaying(false); stepTo(cur - 1); }
      else if (e.key === ' ' && (e.target === P || e.target === document.body)) { e.preventDefault(); setPlaying(!playing); }
    };
    document.addEventListener('keydown', onKey);

    const fillForm = () => (lesson.fields || []).forEach((f) => { form.elements[f.name].value = VIS.fieldText(f, inp[f.name]); });
    const tryRun = (next, note) => {
      const keep = inp;
      try { inp = next; build(); msg.textContent = note || ''; msg.className = 'vz-input-msg'; fillForm(); }
      catch (err) { inp = keep; build(); msg.textContent = err.message; msg.className = 'vz-input-msg bad'; }
    };
    form.addEventListener('submit', (e) => {
      e.preventDefault(); setPlaying(false);
      const raw = {};
      (lesson.fields || []).forEach((f) => { raw[f.name] = form.elements[f.name].value; });
      let next;
      try { next = VIS.parseInput(lesson, raw); } catch (err) { msg.textContent = err.message; msg.className = 'vz-input-msg bad'; return; }
      tryRun(next, '✓ Steps rebuilt for your input');
    });
    form.addEventListener('click', (e) => {
      const a = e.target.closest('button') && e.target.closest('button').dataset.act;
      if (a === 'random') { setPlaying(false); tryRun(lesson.random(), '🎲 New random input'); }
      if (a === 'default') { setPlaying(false); tryRun(JSON.parse(JSON.stringify(lesson.input)), ''); }
    });

    build();
    active = { destroy() { clearTimeout(timer); document.removeEventListener('keydown', onKey); }, program: () => VIS.program(lesson, inp), go: (i) => stepTo(i, false) };
    return active;
  }

  // ---------------------------------------------------------------- page
  function page() {
    const list = $('#vz-list'), box = $('#vz-lesson');
    if (!list || !box) return;
    const L = VIS.lessons.slice().sort((a, b) => a.sec - b.sec || (a.order || 0) - (b.order || 0));
    const secs = [...new Set(L.map((l) => l.sec))];
    list.innerHTML = secs.map((sec) => {
      const ls = L.filter((l) => l.sec === sec);
      return `<div class="vz-group"><div class="vz-gname">${esc(ls[0].cat || 'Section ' + sec)} <span>· section ${sec}</span></div>
        ${ls.map((l) => `<a class="vz-pick" href="#${esc(l.id)}" data-id="${esc(l.id)}">${esc(l.title)}</a>`).join('')}</div>`;
    }).join('');
    $('#vz-total').textContent = L.length;

    let shown = '';
    function show(e) {
      const [id, stepNo] = decodeURIComponent(location.hash.slice(1)).split('/');
      if (id === shown && active && stepNo) { active.go(Number(stepNo) - 1); return; }
      shown = id;
      const lesson = L.find((l) => l.id === id);
      list.querySelectorAll('.vz-pick').forEach((a) => a.classList.toggle('on', a.dataset.id === id));
      const picker = $('#vz-picker'), sum = $('#vz-picksum');
      if (picker) { picker.open = !lesson; sum.textContent = lesson ? `(now: ${lesson.title} · click to choose another)` : ''; }
      if (!lesson) { box.hidden = true; if (active) active.destroy(); return; }
      box.hidden = false;
      const k = L.indexOf(lesson), prev = L[k - 1], next = L[k + 1];
      box.innerHTML = `
        <p class="day-meta">🎬 Visual · Section ${lesson.sec} · <a href="sections/s${String(lesson.sec).padStart(2, '0')}.html">open the notes</a></p>
        <h2 class="vz-title" id="lesson">${esc(lesson.title)}</h2>
        <p class="vz-intro">${fmt(lesson.intro)}</p>
        <div class="vz-mount"></div>
        ${(lesson.tips || []).length ? `<h3>🎯 Interview notes</h3><ul class="vz-tips">${lesson.tips.map((t) => `<li>${fmt(t)}</li>`).join('')}</ul>` : ''}
        <details class="vz-full"><summary>📄 Full program for VS Code (with this input)</summary><div class="vz-prog"></div></details>
        <nav class="vz-nav">${prev ? `<a href="#${esc(prev.id)}">← ${esc(prev.title)}</a>` : '<span></span>'}${next ? `<a href="#${esc(next.id)}">${esc(next.title)} →</a>` : ''}</nav>`;
      const pl = player($('.vz-mount', box), lesson);
      const full = $('.vz-full', box), prog = $('.vz-prog', box);
      const drawProg = () => {
        const src = pl.program(), st = { inCom: false };
        prog.innerHTML = `<div class="editor"><div class="editor-tab"><span class="file${lesson.lang === 'cpp' ? ' cpp' : ''}">${esc(lesson.file || 'main.c')}</span><span class="actions"><button type="button" class="vz-copy">Copy</button></span></div><pre class="code">${src.replace(/\s+$/, '').split('\n').map((l) => `<span class="ln">${hiLine(l, st)}</span>`).join('')}</pre></div>`;
        $('.vz-copy', prog).onclick = async (e) => { try { await navigator.clipboard.writeText(src); e.target.textContent = 'Copied'; } catch { e.target.textContent = 'Select and copy'; } };
      };
      full.addEventListener('toggle', () => { if (full.open) drawProg(); });
      $('.vz-input', box).addEventListener('submit', () => { if (full.open) setTimeout(drawProg); });
      $('.vz-input', box).addEventListener('click', () => { if (full.open) setTimeout(drawProg); });
      document.title = `${lesson.title} · Visual · DSA Notes`;
      if (stepNo) pl.go(Number(stepNo) - 1);
      if (e) box.scrollIntoView({ block: 'start' });
    }
    window.addEventListener('hashchange', show);
    show();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', page); else page();
})();
