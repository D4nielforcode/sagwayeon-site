/* 사과연도 쉽게하기니 — 문제은행 앱 (정적, 서버 없음). 기록은 이 브라우저의 localStorage에만 저장한다. */
(() => {
  'use strict';

  // ---------- data ----------
  const BANK = window.BANK && Array.isArray(window.BANK.questions) ? window.BANK : null;
  const QS = BANK ? BANK.questions : [];
  const byId = Object.fromEntries(QS.map(q => [q.id, q]));
  const isMC = q => q.format === '객관식';
  const MC = QS.filter(isMC);
  const SA = QS.filter(q => !isMC(q));
  const groupOf = q => String(q.unit || '기타').split(' - ')[0].trim();
  const GROUPS = [...new Set(QS.map(groupOf))];
  const setOf = q => Number(q.set) || 0;
  const SETS = [...new Set(QS.map(setOf))].sort((a, b) => a - b);
  const setName = s => (s === 0 ? '기본 세트' : `세트 ${s}`);
  const pointsOf = q => (q.level >= 5 ? 3 : 2);

  // ---------- 기니피그 (직접 그린 SVG) ----------
  const COATS = {
    tri: { base: '#f3e9d8', back: '#c9976b', head: '#76563f', ear: '#cf9f84' },
    ginger: { base: '#d6a777', back: '#b07c52', head: '#f3e9d8', ear: '#c08a6c' },
    choco: { base: '#8a6a52', back: '#5f4636', head: '#f3e9d8', ear: '#a57f68' },
  };
  let gpN = 0;
  function pig({ coat = 'tri', mood = 'calm', prop = '', label = '' } = {}) {
    const c = COATS[coat] || COATS.tri, id = `gp${++gpN}`, ink = '#4f3f33';
    const body = 'M38 102C30 64 76 40 118 42C162 44 188 76 183 106C180 124 156 131 112 131H72C50 131 41 120 38 102Z';
    const eye = mood === 'sleep' ? `<path d="M66 68q6 4 12 0" fill="none" stroke="${ink}" stroke-width="2.4" stroke-linecap="round"/>`
      : mood === 'happy' ? `<path d="M66 69q6-7 12 0" fill="none" stroke="${ink}" stroke-width="2.6" stroke-linecap="round"/>`
      : `<circle cx="72" cy="66" r="5.6" fill="#2a211b"/><circle cx="74" cy="64" r="1.7" fill="#fff"/>`;
    const props = {
      book: `<g stroke="${ink}" stroke-width="2" stroke-linejoin="round"><path d="M14 132l30-14 30 12-30 10z" fill="#e9e2d2"/><path d="M14 132v-5l30-14v5z" fill="#fbf8f1"/><path d="M74 130v-5l-30-12v5z" fill="#f6f1e6"/></g><path d="M24 124l16-7M52 118l14 6" stroke="#b8ad99" stroke-width="1.5"/><ellipse cx="50" cy="118" rx="8" ry="5" fill="${c.ear}" stroke="${ink}" stroke-width="1.6"/>`,
      pencil: `<g transform="rotate(-38 40 112)"><rect x="8" y="106" width="62" height="11" rx="2" fill="#d8bd7c" stroke="${ink}" stroke-width="2"/><path d="M70 106l14 5.5-14 5.5z" fill="#efe1c4" stroke="${ink}" stroke-width="2" stroke-linejoin="round"/><path d="M80 109.5l4 2-4 2z" fill="${ink}"/><rect x="2" y="106" width="8" height="11" rx="2" fill="#c99a9a" stroke="${ink}" stroke-width="2"/></g><ellipse cx="54" cy="116" rx="8" ry="5" fill="${c.ear}" stroke="${ink}" stroke-width="1.6"/>`,
      cheer: `<ellipse cx="44" cy="58" rx="7" ry="10" transform="rotate(-25 44 58)" fill="${c.ear}" stroke="${ink}" stroke-width="1.8"/><g fill="#d9c08a"><path d="M24 30l3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/><path d="M150 18l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/></g>`,
      zzz: `<g fill="none" stroke="#9a8f80" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M100 22h12l-12 12h12"/><path d="M122 6h9l-9 9h9"/></g>`,
    };
    return `<svg class="pig" viewBox="0 0 200 145" ${label ? `role="img" aria-label="${esc(label)}"` : 'aria-hidden="true" focusable="false"'}>
      <defs><clipPath id="${id}"><path d="${body}"/></clipPath></defs>
      <ellipse cx="112" cy="134" rx="78" ry="6" fill="rgba(60,45,30,.10)"/>
      <ellipse cx="72" cy="131" rx="10" ry="5" fill="#e3bfa8" stroke="${ink}" stroke-width="1.6"/><ellipse cx="146" cy="131" rx="10" ry="5" fill="#e3bfa8" stroke="${ink}" stroke-width="1.6"/>
      <path d="${body}" fill="${c.base}"/>
      <g clip-path="url(#${id})"><path d="M126 30C168 40 196 80 190 140H130C152 104 150 64 116 40Z" fill="${c.back}"/><path d="M54 54C62 40 92 36 104 48C104 66 88 78 70 76C60 74 52 66 54 54Z" fill="${c.head}"/></g>
      <path d="${body}" fill="none" stroke="${ink}" stroke-width="2.4" stroke-linejoin="round"/>
      <ellipse cx="96" cy="46" rx="12" ry="8.5" transform="rotate(-24 96 46)" fill="${c.ear}" stroke="${ink}" stroke-width="2"/>
      <ellipse cx="62" cy="86" rx="8" ry="5" fill="#e4ab9b" opacity=".55"/>
      ${eye}
      <path d="M40 83q3.5-3 7 0q-3.5 4-7 0z" fill="#c98b88"/>
      <path d="M43.5 86.5v3.5m0 0q-3 3-6 1m6-1q3 3 6 1" fill="none" stroke="${ink}" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M40 86L18 80M40 89L18 92" stroke="#8a7a6a" stroke-width="1.2" stroke-linecap="round" opacity=".7"/>
      ${props[prop] || ''}
    </svg>`;
  }
  const CIRCLED = ['', '①', '②', '③', '④', '⑤'];

  // ---------- storage ----------
  const KEY = 'sagwayeon:v1';
  const blank = () => ({ attempts: [], notes: {}, current: null, drafts: {}, last: {} });
  let S = blank();
  try { S = Object.assign(blank(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (_) { S = blank(); }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (_) { /* 저장 불가: 시크릿 창 등 */ } };

  // ---------- helpers ----------
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const main = $('#main');
  const fmtTime = sec => { sec = Math.max(0, Math.floor(sec)); const m = Math.floor(sec / 60), s = sec % 60; return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`; };
  const fmtDate = t => { const d = new Date(t); return `${d.getMonth() + 1}월 ${d.getDate()}일 ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; };
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  let toastTimer;
  const toast = msg => { const t = $('.toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('on'), 3000); };

  // ---------- question rendering ----------
  function passageHTML(text) {
    const lines = String(text || '').split('\n').map(s => s.trim()).filter(Boolean);
    return `<div class="passage">${lines.map(l => /^\[가상/.test(l) ? `<p class="pnote">${esc(l)}</p>` : `<p>${esc(l)}</p>`).join('')}</div>`;
  }
  function bogiHTML(statements) {
    if (!statements || !statements.length) return '';
    const items = statements.map(s => {
      const m = String(s).match(/^([ㄱ-ㅎ])\.\s*(.*)$/s);
      return m ? `<li><span class="lb">${m[1]}.</span><span>${esc(m[2])}</span></li>` : `<li><span></span><span>${esc(s)}</span></li>`;
    }).join('');
    return `<section class="bogi" aria-label="보기"><span class="bogi-t" aria-hidden="true">&lt; 보 기 &gt;</span><ol>${items}</ol></section>`;
  }
  const isShort = q => (q.options || []).every(o => String(o).length <= 12);

  /** mode: 'exam' (선택 가능) | 'graded' (정답 표시) */
  function questionHTML(q, no, { mode = 'exam', pick = null, showTitle = false, open = false } = {}) {
    const graded = mode === 'graded';
    const choices = (q.options || []).map((o, i) => {
      const n = i + 1;
      const checked = pick === n;
      let cls = 'choice', tag = '';
      if (graded && n === q.answer) { cls += ' is-answer'; tag = '<span class="tag">정답</span>'; }
      if (graded && checked && n !== q.answer) { cls += ' is-wrong'; tag = '<span class="tag">내 답</span>'; }
      return `<button type="button" class="${cls}" role="radio" aria-checked="${checked}" data-q="${esc(q.id)}" data-n="${n}"
        tabindex="${(pick ? checked : n === 1) ? 0 : -1}" ${graded ? 'disabled' : ''}
        aria-label="${n}번 선지${graded && n === q.answer ? ', 정답' : ''}${graded && checked ? ', 내가 고른 답' : ''}: ${esc(o)}"><span class="num" aria-hidden="true">${n}</span><span>${esc(o)}</span>${tag}</button>`;
    }).join('');
    let mark = '';
    if (graded) {
      mark = pick == null ? '<span class="mark blank">미응답</span>' : pick === q.answer ? '<span class="mark ok">○ 정답</span>' : '<span class="mark no">✕ 오답</span>';
    }
    const exp = graded ? `<details class="exp" ${open ? 'open' : ''}><summary>해설 보기</summary><div class="exp-body">
        <p><b>정답 ${CIRCLED[q.answer] || q.answer}</b>${pick && pick !== q.answer ? ` · 내가 고른 답 ${CIRCLED[pick]}` : ''}</p>
        <p>${esc(q.explanation)}</p>
        ${q.tags && q.tags.length ? `<div class="tags">${q.tags.map(t => `<span>${esc(t)}</span>`).join('')}</div>` : ''}
        ${q.sources && q.sources.length ? `<ol class="sources">${q.sources.map(s => `<li>${esc(s)}</li>`).join('')}</ol>` : ''}
      </div></details>` : '';
    return `<article class="q" id="q-${esc(q.id)}" aria-labelledby="qs-${esc(q.id)}">
      ${showTitle ? `<p class="q-title">${esc(q.unit)} · ${esc(q.title)}</p>` : ''}
      <div class="row" style="justify-content:space-between;align-items:flex-start;flex-wrap:nowrap;gap:var(--s-2)">
        <p class="stem" id="qs-${esc(q.id)}"><span class="no">${no}.</span><span class="txt">${esc(q.question).replace(/&lt;보기&gt;/g, '<span class="nw">&lt;보기&gt;</span>')} <span class="pts">[${pointsOf(q)}점]</span></span></p>
        ${mark}
      </div>
      ${passageHTML(q.passage)}
      ${bogiHTML(q.statements)}
      <div class="choices ${isShort(q) ? 'grid' : ''}" role="radiogroup" aria-labelledby="qs-${esc(q.id)}">${choices}</div>
      ${exp}
    </article>`;
  }

  // radio keyboard: arrows move + select
  function bindRadios(root, onPick) {
    root.addEventListener('click', e => {
      const b = e.target.closest('[role="radio"][data-q]');
      if (!b || b.disabled) return;
      onPick(b.dataset.q, Number(b.dataset.n));
    });
    root.addEventListener('keydown', e => {
      const b = e.target.closest('[role="radio"][data-q]');
      if (!b || b.disabled) return;
      const group = $$('[role="radio"]', b.parentElement);
      const i = group.indexOf(b);
      let j = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') j = (i + 1) % group.length;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') j = (i - 1 + group.length) % group.length;
      if (j == null) return;
      e.preventDefault();
      group[j].focus();
      onPick(group[j].dataset.q, Number(group[j].dataset.n));
    });
  }
  function syncPick(qid, n) {
    $$(`[role="radio"][data-q="${CSS.escape(qid)}"]`).forEach(el => {
      const on = Number(el.dataset.n) === n;
      el.setAttribute('aria-checked', String(on));
      if (el.classList.contains('choice')) el.tabIndex = on ? 0 : -1;
    });
  }

  // ---------- views ----------
  const views = {};
  let timerId = null;
  let homeFilter = { set: '전체', group: '전체', format: '전체', text: '' };
  let homeLimit = 30;

  function setNav(name) { $$('[data-nav]').forEach(a => { if (a.dataset.nav === name) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); }); }
  function render(html, nav, title) {
    clearInterval(timerId); timerId = null;
    main.innerHTML = html;
    setNav(nav);
    document.title = title ? `${title} · 사과연도 쉽게하기니` : '사과연도 쉽게하기니';
    window.scrollTo(0, 0);
    main.focus({ preventScroll: true });
  }
  function noData() {
    render(`<div class="wrap narrow"><div class="empty"><p>문제 데이터를 불러오지 못했습니다. data/bank.js 파일이 있는지 확인하세요.</p><button class="btn" onclick="location.reload()">다시 불러오기</button></div></div>`, 'home', '오류');
  }

  // S01 home
  const PAGE = 30;
  const statusOf = q => {
    if (!isMC(q)) return S.drafts[q.id] && S.drafts[q.id].revealed ? '<span class="status ok">작성함</span>' : '<span class="status none">서답형</span>';
    const r = S.last[q.id];
    return r == null ? '<span class="status none">안 풂</span>' : r ? '<span class="status ok">○ 맞힘</span>' : '<span class="status no">✕ 틀림</span>';
  };
  const filtered = () => {
    const f = homeFilter, words = f.text.trim().toLowerCase().split(/\s+/).filter(Boolean);
    return QS.filter(q => (f.set === '전체' || setOf(q) === Number(f.set))
      && (f.group === '전체' || groupOf(q) === f.group)
      && (f.format === '전체' || q.format === f.format)
      && (!words.length || words.every(w => `${q.id} ${q.title} ${q.unit} ${(q.tags || []).join(' ')}`.toLowerCase().includes(w))));
  };
  function drawList() {
    const list = filtered(), listMC = list.filter(isMC), f = homeFilter;
    const narrowed = f.set !== '전체' || f.group !== '전체' || f.format !== '전체' || f.text.trim();
    const shown = list.slice(0, homeLimit);
    $('#list-head').innerHTML = `<p class="list-count" aria-live="polite"><b>${list.length}</b>문항${narrowed ? ` / 전체 ${QS.length}` : ''}</p>
      ${narrowed && listMC.length ? `<button class="btn btn-primary" data-act="start-filter">고른 객관식 ${listMC.length}문항 시험</button>` : ''}`;
    $('#list-body').innerHTML = list.length ? `<ul class="qlist">${shown.map(q => `<li><a class="qitem" href="${isMC(q) ? `#/q/${encodeURIComponent(q.id)}` : `#/written/${encodeURIComponent(q.id)}`}">
        <span class="qid">${esc(q.id)}</span>
        <span><span class="qt">${esc(q.title)}</span><span class="qm">${esc(setName(setOf(q)))} · ${esc(q.unit)} · ${esc(q.format)}${isMC(q) ? (q.statements && q.statements.length ? ' · 합답형' : '') : ` · 소문항 ${(q.parts || []).length}개`} · 난도 ${esc(q.level)}</span></span>
        ${statusOf(q)}</a></li>`).join('')}</ul>
        ${list.length > shown.length ? `<div class="more"><button class="btn" data-act="more">${Math.min(PAGE, list.length - shown.length)}문항 더 보기 (${shown.length}/${list.length})</button></div>` : ''}`
      : `<div class="empty">${pig({ mood: 'sleep', prop: 'zzz', coat: 'ginger' })}<p>이 조건에 맞는 문항이 없습니다.</p><button class="btn" data-act="reset-filter">조건 지우기</button></div>`;
    $$('[data-f]').forEach(c => c.setAttribute('aria-pressed', String(homeFilter[c.dataset.f] === c.dataset.v)));
  }

  views.home = () => {
    const done = Object.keys(S.last).length;
    const wrong = Object.keys(S.notes).length;
    const cur = S.current && S.current.qids && S.current.qids.length ? S.current : null;
    const chip = (key, val, label, n) => `<button type="button" class="chip" data-f="${key}" data-v="${esc(val)}" aria-pressed="${homeFilter[key] === val}">${esc(label)}${n != null ? `<span class="n">${n}</span>` : ''}</button>`;
    const setCard = s => {
      const mc = MC.filter(q => setOf(q) === s), sa = SA.filter(q => setOf(q) === s).length;
      const tried = mc.filter(q => S.last[q.id] != null), ok = tried.filter(q => S.last[q.id]).length;
      const pct = mc.length ? Math.round(tried.length / mc.length * 100) : 0;
      return `<li><button type="button" class="setcard" data-set="${s}">
        <span class="sc-name">${esc(setName(s))}</span>
        <span class="sc-meta">객관식 ${mc.length} · 서답형 ${sa}</span>
        <span class="sc-bar" aria-hidden="true"><i style="width:${pct}%"></i></span>
        <span class="sc-prog">${tried.length ? `${tried.length}/${mc.length} 풂 · 정답 ${ok}` : '아직 안 풂'}</span>
      </button></li>`;
    };
    render(`<div class="wrap">
      <section class="hero">
        <div class="hero-text">
          <h1>사과연도 쉽게하기니</h1>
          <p>사회과제 연구 문제 ${QS.length}개를 세트별로 시험지처럼 풀고, 바로 채점과 해설을 확인합니다.</p>
          <div class="stats">
            <div class="stat"><b>${MC.length}</b><span>객관식</span></div>
            <div class="stat"><b>${SA.length}</b><span>서답형</span></div>
            <div class="stat"><b>${done}</b><span>푼 객관식</span></div>
            <div class="stat"><b>${wrong}</b><span>오답노트</span></div>
          </div>
          ${cur ? `<div class="resume"><span><b>풀던 시험이 있습니다.</b> ${esc(cur.label || '')} ${Object.keys(cur.picks || {}).length}/${cur.qids.length}문항 표기, ${fmtTime(cur.elapsed || 0)} 경과</span>
            <span class="row"><button class="btn btn-ghost" data-act="discard">버리기</button><a class="btn btn-primary" href="#/exam">이어 풀기</a></span></div>` : ''}
          <div class="row">
            <button class="btn btn-primary" data-act="start-random">무작위 20문항 시험</button>
            ${wrong ? `<a class="btn" href="#/notes">오답만 다시 풀기 (${wrong})</a>` : ''}
            <button class="btn btn-ghost" data-act="start-all">객관식 ${MC.length}문항 전체 시험</button>
          </div>
        </div>
        <div class="hero-pig">${pig({ prop: 'book', label: '책을 읽는 기니피그' })}</div>
      </section>

      <section class="section" aria-labelledby="h-sets">
        <div class="section-h"><h2 id="h-sets">세트별 시험</h2><p class="muted">세트 하나가 객관식 한 회분입니다</p></div>
        <ul class="sets">${SETS.map(setCard).join('')}</ul>
      </section>

      <section class="section" aria-labelledby="h-list">
        <div class="section-h"><h2 id="h-list">문항 찾기</h2></div>
        <div class="filters">
          <div class="filter-row">
            <label class="search"><span class="sr">제목, 단원, 태그로 찾기</span><input type="search" id="q-search" placeholder="제목, 단원, 태그로 찾기 (예: 표집, 신뢰도)" value="${esc(homeFilter.text)}" autocomplete="off"></label>
            <label class="select"><span class="sr">단원</span><select id="q-group"><option value="전체">모든 단원</option>${GROUPS.map(g => `<option value="${esc(g)}" ${homeFilter.group === g ? 'selected' : ''}>${esc(g)} (${QS.filter(q => groupOf(q) === g).length})</option>`).join('')}</select></label>
          </div>
          <div class="chips" role="group" aria-label="세트 고르기">${chip('set', '전체', '모든 세트')}${SETS.map(s => chip('set', String(s), setName(s))).join('')}</div>
          <div class="chips" role="group" aria-label="유형 고르기">${['전체', '객관식', '서답형'].map(f => chip('format', f, f === '전체' ? '모든 유형' : f, f === '전체' ? null : QS.filter(q => q.format === f).length)).join('')}</div>
        </div>
        <div class="list-head" id="list-head"></div>
        <div id="list-body"></div>
        ${BANK.note ? `<p class="note">${esc(BANK.note)}</p>` : ''}
      </section>
    </div>`, 'home');
    drawList();

    $('#q-search').oninput = e => { homeFilter.text = e.target.value; homeLimit = PAGE; drawList(); };
    $('#q-group').onchange = e => { homeFilter.group = e.target.value; homeLimit = PAGE; drawList(); };
    main.onclick = e => {
      const c = e.target.closest('[data-f]');
      if (c) { homeFilter[c.dataset.f] = c.dataset.v; homeLimit = PAGE; drawList(); return; }
      const sc = e.target.closest('[data-set]');
      if (sc) { const s = Number(sc.dataset.set); startExam(MC.filter(q => setOf(q) === s).map(q => q.id), `${setName(s)} 객관식`); return; }
      const a = e.target.closest('[data-act]');
      if (!a) return;
      const act = a.dataset.act;
      if (act === 'start-all') startExam(MC.map(q => q.id), '객관식 전체');
      if (act === 'start-random') startExam(shuffle(MC.map(q => q.id)).slice(0, 20), '무작위 20문항');
      if (act === 'start-filter') startExam(filtered().filter(isMC).map(q => q.id), '고른 문항 시험');
      if (act === 'more') { const n = homeLimit; homeLimit += PAGE; drawList(); const items = $$('.qitem'); if (items[n]) items[n].focus(); }
      if (act === 'reset-filter') { homeFilter = { set: '전체', group: '전체', format: '전체', text: '' }; homeLimit = PAGE; views.home(); }
      if (act === 'discard') { S.current = null; save(); toast('풀던 시험을 지웠습니다.'); views.home(); }
    };
  };

  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

  function startExam(qids, label) {
    qids = qids.filter(id => byId[id] && isMC(byId[id]));
    if (!qids.length) { toast('시험에 넣을 객관식 문항이 없습니다.'); return; }
    if (S.current && S.current.qids && Object.keys(S.current.picks || {}).length && !confirm('풀던 시험이 있습니다. 새 시험을 시작하면 지워집니다. 계속할까요?')) return;
    S.current = { id: uid(), label, qids, picks: {}, elapsed: 0, startedAt: Date.now() };
    save();
    if (location.hash === '#/exam') route(); else location.hash = '#/exam';
  }

  // S02 exam
  views.exam = () => {
    const cur = S.current;
    if (!cur || !cur.qids || !cur.qids.length) {
      render(`<div class="wrap narrow"><div class="empty">${pig({ mood: 'sleep', prop: 'zzz' })}<p>진행 중인 시험이 없습니다.</p><a class="btn btn-primary" href="#/">문제은행으로 가기</a></div></div>`, 'home', '시험지');
      return;
    }
    const qs = cur.qids.map(id => byId[id]).filter(Boolean);
    const total = qs.reduce((s, q) => s + pointsOf(q), 0);
    const answered = () => Object.keys(cur.picks).filter(id => cur.qids.includes(id)).length;
    const omrRows = () => qs.map((q, i) => `<div class="omr-row" role="radiogroup" aria-label="${i + 1}번 답안">
        <span class="rn"><a href="#q-${esc(q.id)}" data-jump="${esc(q.id)}" aria-label="${i + 1}번 문항으로 이동">${i + 1}</a></span>
        ${[1, 2, 3, 4, 5].map(n => `<button type="button" class="bub" role="radio" data-q="${esc(q.id)}" data-n="${n}" aria-checked="${cur.picks[q.id] === n}" aria-label="${i + 1}번 ${CIRCLED[n]}" tabindex="${(cur.picks[q.id] ? cur.picks[q.id] === n : n === 1) ? 0 : -1}"><i aria-hidden="true">${n}</i></button>`).join('')}
      </div>`).join('');
    const omrBlock = (idp) => `<h2 id="${idp}-h">답안지 <span class="omr-count">${answered()}/${qs.length}</span></h2>
      <div class="omr-rows">${omrRows()}</div>
      <div class="omr-actions"><button class="btn btn-primary" data-act="submit">답안 제출</button><button class="btn btn-ghost" data-act="reset">표기 모두 지우기</button></div>`;

    render(`<div class="exam has-omr">
      <div class="paper">
        <header class="ph">
          <div><p class="kicker">${esc(cur.label || '모의 시험')}</p><h1>사회과제 연구 영역</h1></div>
          <div class="meta"><span class="timer" aria-label="경과 시간">${fmtTime(cur.elapsed || 0)}</span>${qs.length}문항 · ${total}점</div>
        </header>
        <div class="cols ${qs.length > 1 ? 'two' : ''}">${qs.map((q, i) => questionHTML(q, i + 1, { pick: cur.picks[q.id] || null })).join('')}</div>
      </div>
      <aside class="omr omr-side" aria-labelledby="omr-h">${omrBlock('omr')}</aside>
      <div class="omr-bar no-print">
        <span class="prog"><span class="omr-count">${answered()}/${qs.length}</span> 표기<small class="timer-sm">${fmtTime(cur.elapsed || 0)}</small></span>
        <button class="btn" data-act="sheet">답안지</button>
        <button class="btn btn-primary" data-act="submit">제출</button>
      </div>
      <dialog class="sheet" id="sheet" aria-labelledby="sheet-h"><div class="omr" style="box-shadow:none;padding:0">${omrBlock('sheet')}</div>
        <div class="row" style="margin-top:var(--s-3)"><button class="btn" data-act="close-sheet">닫기</button></div></dialog>
      <dialog id="confirm" aria-labelledby="confirm-h"><h2 id="confirm-h">답안을 제출할까요?</h2><p id="confirm-msg"></p>
        <div class="row"><button class="btn" data-act="cancel">계속 풀기</button><button class="btn btn-primary" data-act="really-submit">제출하고 채점</button></div></dialog>
    </div>`, 'home', '시험지');

    const updateCounts = () => $$('.omr-count').forEach(el => { el.textContent = `${answered()}/${qs.length}`; });
    const onPick = (qid, n) => {
      cur.picks[qid] = n; save(); syncPick(qid, n); updateCounts();
      const bubbles = $$(`.bub[data-q="${CSS.escape(qid)}"]`); bubbles.forEach(b => { b.tabIndex = Number(b.dataset.n) === n ? 0 : -1; });
    };
    bindRadios(main, onPick);

    const started = Date.now(), base = cur.elapsed || 0;
    timerId = setInterval(() => {
      cur.elapsed = base + (Date.now() - started) / 1000;
      $$('.timer, .timer-sm').forEach(el => { el.textContent = fmtTime(cur.elapsed); });
      if (Math.floor(cur.elapsed) % 5 === 0) save();
    }, 1000);

    main.onclick = e => {
      const j = e.target.closest('[data-jump]');
      if (j) { e.preventDefault(); const sh = $('#sheet'); if (sh.open) sh.close(); const t = $(`#q-${CSS.escape(j.dataset.jump)}`); t.scrollIntoView({ behavior: 'smooth', block: 'start' }); const f = $('.choice[tabindex="0"]', t); if (f) f.focus({ preventScroll: true }); return; }
      const a = e.target.closest('[data-act]'); if (!a) return;
      const act = a.dataset.act;
      if (act === 'sheet') $('#sheet').showModal();
      if (act === 'close-sheet') $('#sheet').close();
      if (act === 'reset') { if (confirm('표기한 답을 모두 지울까요?')) { cur.picks = {}; save(); qs.forEach(q => syncPick(q.id, 0)); updateCounts(); toast('표기를 모두 지웠습니다.'); } }
      if (act === 'submit') {
        const sh = $('#sheet'); if (sh.open) sh.close();
        const miss = qs.map((q, i) => cur.picks[q.id] ? null : i + 1).filter(Boolean);
        $('#confirm-msg').textContent = miss.length ? `아직 표기하지 않은 문항이 ${miss.length}개 있습니다: ${miss.join(', ')}번. 표기하지 않은 문항은 오답으로 처리됩니다.` : `${qs.length}문항 모두 표기했습니다.`;
        $('#confirm').showModal();
      }
      if (act === 'cancel') $('#confirm').close();
      if (act === 'really-submit') { $('#confirm').close(); finishExam(); }
    };
  };

  function finishExam() {
    const cur = S.current; if (!cur) return;
    const qs = cur.qids.map(id => byId[id]).filter(Boolean);
    let correct = 0, score = 0, total = 0;
    qs.forEach(q => {
      const p = cur.picks[q.id] || null, ok = p === q.answer;
      total += pointsOf(q);
      if (ok) { correct++; score += pointsOf(q); }
      S.last[q.id] = ok;
      if (ok) delete S.notes[q.id];
      else { const n = S.notes[q.id] || { wrong: 0 }; S.notes[q.id] = { wrong: n.wrong + 1, at: Date.now(), pick: p }; }
    });
    const att = { id: cur.id, label: cur.label, qids: cur.qids, picks: cur.picks, elapsed: Math.round(cur.elapsed || 0), at: Date.now(), correct, score, total };
    S.attempts.unshift(att);
    S.attempts = S.attempts.slice(0, 50);
    S.current = null; save();
    location.hash = `#/result/${att.id}`;
  }

  // S03 result
  views.result = id => {
    const att = S.attempts.find(a => a.id === id);
    if (!att) { render(`<div class="wrap narrow"><div class="empty"><p>이 시험 기록을 찾을 수 없습니다. 다른 기기나 브라우저에서 푼 기록은 여기에 없습니다.</p><a class="btn btn-primary" href="#/history">기록 보기</a></div></div>`, 'history', '채점 결과'); return; }
    const qs = att.qids.map(i => byId[i]).filter(Boolean);
    const state = q => att.picks[q.id] == null ? 'blank' : att.picks[q.id] === q.answer ? 'ok' : 'no';
    const wrongIds = qs.filter(q => state(q) !== 'ok').map(q => q.id);
    render(`<div class="exam">
      <section class="score" aria-labelledby="score-h">
        <h1 class="sr" id="score-h">채점 결과</h1>
        <div class="score-top">
          <div><p class="kicker" style="color:var(--c-text-muted);font-weight:700">${esc(att.label)} · ${fmtDate(att.at)}</p>
            <p class="score-big">${att.score}<small> / ${att.total}점</small></p></div>
          <div class="stats"><div class="stat"><b>${att.correct}/${qs.length}</b><span>맞힌 문항</span></div><div class="stat"><b>${fmtTime(att.elapsed)}</b><span>걸린 시간</span></div></div>
          <div class="score-pig">${att.correct === qs.length ? pig({ mood: 'happy', prop: 'cheer', coat: 'ginger', label: '만점을 축하하는 기니피그' }) : pig({ prop: 'pencil', coat: 'choco', label: '연필을 든 기니피그' })}</div>
        </div>
        <nav class="grid-ox" aria-label="정오표">${qs.map((q, i) => `<a class="ox ${state(q)}" href="#q-${esc(q.id)}" data-jump="${esc(q.id)}" aria-label="${i + 1}번 ${state(q) === 'ok' ? '정답' : state(q) === 'no' ? '오답' : '미응답'}">${i + 1}<b aria-hidden="true">${state(q) === 'ok' ? '○' : state(q) === 'no' ? '✕' : '－'}</b></a>`).join('')}</nav>
        <div class="row no-print">
          ${wrongIds.length ? `<button class="btn btn-primary" data-act="retry">틀린 ${wrongIds.length}문항 다시 풀기</button>` : '<span class="status ok">모두 맞혔습니다.</span>'}
          <a class="btn" href="#/">문제은행</a>
        </div>
      </section>
      <div class="paper">
        <header class="ph"><div><p class="kicker">채점한 시험지</p><h1>사회과제 연구 영역</h1></div><div class="meta">틀린 문항은 해설이 펼쳐져 있습니다</div></header>
        <div class="cols two">${qs.map((q, i) => questionHTML(q, i + 1, { mode: 'graded', pick: att.picks[q.id] || null, open: state(q) !== 'ok', showTitle: true })).join('')}</div>
      </div>
    </div>`, 'history', '채점 결과');
    main.onclick = e => {
      const j = e.target.closest('[data-jump]');
      if (j) { e.preventDefault(); const t = $(`#q-${CSS.escape(j.dataset.jump)}`); t.scrollIntoView({ behavior: 'smooth', block: 'start' }); t.setAttribute('tabindex', '-1'); t.focus({ preventScroll: true }); return; }
      const a = e.target.closest('[data-act="retry"]'); if (a) startExam(wrongIds, '틀린 문항 다시 풀기');
    };
  };

  // S07 single question
  views.q = id => {
    const q = byId[id];
    if (!q || !isMC(q)) { notFound(); return; }
    const idx = MC.indexOf(q);
    const prev = MC[idx - 1], next = MC[idx + 1];
    let pick = null, graded = false;
    const draw = () => {
      $('#single').innerHTML = questionHTML(q, idx + 1, { mode: graded ? 'graded' : 'exam', pick, showTitle: true, open: true });
      $('#grade').hidden = graded; $('#again').hidden = !graded;
      $('#grade').disabled = !pick;
    };
    render(`<div class="exam" style="max-width:var(--w-read)">
      <a class="back" href="#/">← 문제은행</a>
      <div class="paper"><div id="single"></div>
        <div class="row no-print" style="margin-top:var(--s-4)">
          <button class="btn btn-primary" id="grade" disabled>채점하기</button>
          <button class="btn" id="again" hidden>다시 풀기</button>
        </div>
      </div>
      <nav class="row" aria-label="문항 이동" style="justify-content:space-between">
        ${prev ? `<a class="btn" href="#/q/${encodeURIComponent(prev.id)}">← ${esc(prev.id)}</a>` : '<span></span>'}
        ${next ? `<a class="btn" href="#/q/${encodeURIComponent(next.id)}">${esc(next.id)} →</a>` : ''}
      </nav>
    </div>`, 'home', `${q.id} ${q.title}`);
    draw();
    bindRadios($('#single'), (qid, n) => { pick = n; syncPick(qid, n); $('#grade').disabled = false; });
    $('#grade').onclick = () => {
      if (!pick) return;
      graded = true;
      const ok = pick === q.answer;
      S.last[q.id] = ok;
      if (ok) delete S.notes[q.id]; else { const n = S.notes[q.id] || { wrong: 0 }; S.notes[q.id] = { wrong: n.wrong + 1, at: Date.now(), pick }; }
      save(); draw();
      toast(ok ? '정답입니다.' : '오답입니다. 오답노트에 넣었습니다.');
      $('#again').focus();
    };
    $('#again').onclick = () => { pick = null; graded = false; draw(); const f = $('.choice', $('#single')); if (f) f.focus(); };
  };

  // S04 written
  views.written = id => {
    const q = byId[id];
    if (!q || isMC(q)) { notFound(); return; }
    const d = S.drafts[q.id] || (S.drafts[q.id] = { parts: [], checks: {}, revealed: false });
    const idx = SA.indexOf(q);
    const prev = SA[idx - 1], next = SA[idx + 1];
    const totalRub = (q.parts || []).reduce((s, p) => s + (p.rubric || []).length, 0);
    const checked = () => Object.values(d.checks).filter(Boolean).length;
    render(`<div class="exam" style="max-width:var(--w-read)">
      <a class="back" href="#/">← 문제은행</a>
      <div class="paper">
        <header class="ph"><div><p class="kicker">서답형 · ${esc(q.unit)}</p><h1>${esc(q.title)}</h1></div><div class="meta">${esc(q.id)} · 난도 ${esc(q.level)}</div></header>
        <div style="display:grid;gap:var(--s-3)">
          ${passageHTML(q.passage)}
          ${(q.parts || []).map((p, i) => `<div class="part">
            <label for="ans-${i}"><span class="no">(${i + 1})</span><span>${esc(p.q)}</span></label>
            <textarea id="ans-${i}" data-i="${i}" placeholder="여기에 답을 써 보세요. 자동으로 저장됩니다.">${esc(d.parts[i] || '')}</textarea>
            <p class="count" id="cnt-${i}">${(d.parts[i] || '').length}자</p>
            <div class="model" ${d.revealed ? '' : 'hidden'} data-model>
              <h3>예시 답안</h3><p>${esc(p.answer)}</p>
              ${(p.rubric || []).length ? `<h3>채점 기준 · 내 답에 해당하면 체크</h3><ul class="rubric">${p.rubric.map((r, k) => `<li><label><input type="checkbox" data-c="${i}-${k}" ${d.checks[`${i}-${k}`] ? 'checked' : ''}><span>${esc(r)}</span></label></li>`).join('')}</ul>` : ''}
            </div>
          </div>`).join('')}
          <div class="row no-print">
            <button class="btn btn-primary" id="reveal" ${d.revealed ? 'hidden' : ''}>예시 답안과 채점 기준 보기</button>
            <span class="rubric-sum" id="rsum" ${d.revealed ? '' : 'hidden'} aria-live="polite">충족한 기준 ${checked()}/${totalRub}</span>
            <button class="btn btn-ghost btn-danger" id="clear">내 답 지우기</button>
          </div>
          ${q.sources && q.sources.length ? `<ol class="sources">${q.sources.map(s => `<li>${esc(s)}</li>`).join('')}</ol>` : ''}
        </div>
      </div>
      <nav class="row" aria-label="서답형 이동" style="justify-content:space-between">
        ${prev ? `<a class="btn" href="#/written/${encodeURIComponent(prev.id)}">← ${esc(prev.id)}</a>` : '<span></span>'}
        ${next ? `<a class="btn" href="#/written/${encodeURIComponent(next.id)}">${esc(next.id)} →</a>` : ''}
      </nav>
    </div>`, 'home', `${q.id} ${q.title}`);
    main.oninput = e => {
      const t = e.target;
      if (t.matches('textarea[data-i]')) { d.parts[Number(t.dataset.i)] = t.value; $(`#cnt-${t.dataset.i}`).textContent = `${t.value.length}자`; save(); }
    };
    main.onchange = e => {
      const c = e.target;
      if (c.matches('input[data-c]')) { d.checks[c.dataset.c] = c.checked; save(); $('#rsum').textContent = `충족한 기준 ${checked()}/${totalRub}`; }
    };
    $('#reveal').onclick = () => {
      const empty = !(d.parts || []).some(s => s && s.trim());
      if (empty && !confirm('아직 답을 쓰지 않았습니다. 그래도 예시 답안을 볼까요?')) return;
      d.revealed = true; save();
      $$('[data-model]').forEach(m => { m.hidden = false; });
      $('#reveal').hidden = true; $('#rsum').hidden = false;
      const first = $('[data-model]'); if (first) first.scrollIntoView({ behavior: 'smooth', block: 'center' });
    };
    $('#clear').onclick = () => {
      if (!confirm('이 문항에 쓴 답과 체크를 모두 지울까요?')) return;
      S.drafts[q.id] = { parts: [], checks: {}, revealed: false }; save(); views.written(id); toast('지웠습니다.');
    };
  };

  // S05 notes
  views.notes = () => {
    const ids = Object.keys(S.notes).filter(id => byId[id]).sort((a, b) => (S.notes[b].at || 0) - (S.notes[a].at || 0));
    render(`<div class="wrap narrow">
      <div class="section-h" style="padding:var(--s-5) 0"><h1 style="font-size:var(--t-xl);line-height:var(--l-xl)">오답노트</h1>
        ${ids.length ? `<button class="btn btn-primary" data-act="retry">${ids.length}문항 다시 풀기</button>` : ''}</div>
      ${ids.length ? `<p class="note" style="margin-bottom:var(--s-4)">다시 풀어서 맞히면 노트에서 빠집니다.</p><div class="cards">${ids.map((id, i) => {
        const q = byId[id], n = S.notes[id];
        return `<div class="paper" style="padding:var(--s-5)">${questionHTML(q, i + 1, { mode: 'graded', pick: n.pick || null, showTitle: true })}
          <div class="row no-print"><span class="status no">틀린 횟수 ${n.wrong}</span><a class="btn btn-ghost" href="#/q/${encodeURIComponent(id)}">이 문항만 풀기</a><button class="btn btn-ghost btn-danger" data-del="${esc(id)}">노트에서 빼기</button></div></div>`;
      }).join('')}</div>`
      : `<div class="empty">${pig({ mood: 'happy', coat: 'ginger' })}<p>틀린 문항이 아직 없습니다. 시험을 보면 틀린 문항이 여기에 모입니다.</p><a class="btn btn-primary" href="#/">문제은행으로 가기</a></div>`}
    </div>`, 'notes', '오답노트');
    main.onclick = e => {
      const d = e.target.closest('[data-del]');
      if (d) { delete S.notes[d.dataset.del]; save(); toast('노트에서 뺐습니다.'); views.notes(); return; }
      if (e.target.closest('[data-act="retry"]')) startExam(ids, '오답노트 다시 풀기');
    };
  };

  // S06 history
  views.history = () => {
    const list = S.attempts.filter(a => a && a.id);
    render(`<div class="wrap narrow">
      <div class="section-h" style="padding:var(--s-5) 0"><h1 style="font-size:var(--t-xl);line-height:var(--l-xl)">시험 기록</h1>
        ${list.length ? '<button class="btn btn-ghost btn-danger" data-act="wipe">기록 모두 지우기</button>' : ''}</div>
      ${list.length ? `<ul class="qlist">${list.map(a => `<li><a class="hist" href="#/result/${encodeURIComponent(a.id)}">
          <span><b>${a.score}</b> / ${a.total}점 · ${a.correct}/${a.qids.length}문항</span><span>${fmtTime(a.elapsed)}</span>
          <span>${esc(a.label)}</span><span>${fmtDate(a.at)}</span></a></li>`).join('')}</ul>`
      : `<div class="empty">${pig({ prop: 'pencil', coat: 'choco' })}<p>아직 본 시험이 없습니다.</p><a class="btn btn-primary" href="#/">첫 시험 보기</a></div>`}
      <p class="note" style="margin-top:var(--s-5)">기록과 오답노트는 이 브라우저에만 저장됩니다. 다른 기기에서는 보이지 않습니다.</p>
    </div>`, 'history', '기록');
    main.onclick = e => {
      if (e.target.closest('[data-act="wipe"]') && confirm('시험 기록, 오답노트, 서답형 답안을 모두 지울까요? 되돌릴 수 없습니다.')) { S = blank(); save(); toast('모두 지웠습니다.'); views.history(); }
    };
  };

  function notFound() {
    render(`<div class="wrap narrow"><div class="empty">${pig({ mood: 'sleep', prop: 'zzz', coat: 'choco' })}<p>찾는 화면이나 문항이 없습니다.</p><a class="btn btn-primary" href="#/">문제은행으로 가기</a></div></div>`, 'home', '없는 화면');
  }

  // ---------- router ----------
  function route() {
    main.onclick = main.oninput = main.onchange = null;
    if (!BANK) { noData(); return; }
    const h = location.hash.replace(/^#\/?/, '');
    if (h.startsWith('q-')) return; // in-page anchor
    const [name, arg] = h.split('/').map(decodeURIComponent);
    if (!name) return views.home();
    if (name === 'exam') return views.exam();
    if (name === 'result' && arg) return views.result(arg);
    if (name === 'q' && arg) return views.q(arg);
    if (name === 'written' && arg) return views.written(arg);
    if (name === 'notes') return views.notes();
    if (name === 'history') return views.history();
    notFound();
  }
  const brand = $('.brand'); if (brand) brand.insertAdjacentHTML('afterbegin', pig());
  window.addEventListener('hashchange', route);
  window.addEventListener('pagehide', save);
  document.addEventListener('visibilitychange', () => { if (document.hidden) save(); });
  route();
})();
