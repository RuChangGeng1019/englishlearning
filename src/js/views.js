import { DEFAULT_SUPABASE_URL } from './config.js';
import { getDifficultyLabel } from './engine.js';

export function esc(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderZhHighlight(text) {
  return esc(text).replace(/(【[^】]+】)/g, '<span class="hl-word">$1</span>');
}

const MODE_LABELS = {
  adaptive: '自适应混合',
  choice: '刷词选择题',
  fill: '语境填空',
};

export function renderApp(state, cfg) {
  let mainHtml = '';
  if (state.view === 'home') {
    mainHtml = renderHomeView(state);
  } else if (state.view === 'mode-select') {
    mainHtml = renderModeSelectView(state);
  } else if (state.view === 'practice' && state.question) {
    mainHtml = renderPracticeView(state);
  } else if (state.view === 'lexicon') {
    mainHtml = renderLexiconView(state);
  } else {
    mainHtml = renderStatsView(state);
  }

  const isPractice = state.view === 'practice';

  return `
    <header class="header">
      <div class="header-inner">
        <div class="header-left">
          <button class="brand" data-action="go-view" data-val="home" title="返回首页">
            <span class="brand-logo">LC</span>
            <div>
              <div class="brand-title">LexiContext</div>
              <div class="brand-sub">语境词辨</div>
            </div>
          </button>
        </div>

        <button class="account-btn ${state.user ? 'synced' : ''}" data-action="open-modal">
          ${state.user ? '云同步 · ' + esc(state.user.email.split('@')[0]) : cfg.ready ? '登录同步' : '本地 / 配置'}
        </button>
      </div>
    </header>
    <main class="main ${isPractice ? 'practice-main' : ''}">${mainHtml}</main>
    ${state.modalOpen ? renderModal(state, cfg) : ''}
  `;
}

function renderHomeView(state) {
  const st = state.userState;
  const lv = Number(st.difficulty_level || 1.5);
  const revLen = (st.revenge_queue || []).length;
  const learned = Object.keys(state.progressMap || {}).length;
  const exCount = (state.dataset.exercises || []).length;

  return `
    <div class="hero-meta">
      <span>当前水位 <strong class="mono">Lv.${lv.toFixed(1)}</strong> · ${getDifficultyLabel(lv).split(' ')[1]}</span>
      <span>词库 <strong class="mono">${state.dataset.lexemes.length}</strong> 项 · 习题 <strong class="mono">${exCount}</strong> 道 · 已学 <strong class="mono">${learned}</strong></span>
    </div>

    <div class="module-stack">
      <button type="button" class="module-card featured" data-action="go-view" data-val="mode-select">
        <div class="module-left">
          <span class="module-icon">练</span>
          <div>
            <div class="module-name-row">
              <span class="module-name">练习</span>
            </div>
            <div class="module-desc">进入模式选择：自适应混合、刷词选择题、语境填空</div>
          </div>
        </div>
        <span class="module-arrow">→</span>
      </button>

      <button type="button" class="module-card" data-action="go-view" data-val="lexicon">
        <div class="module-left">
          <span class="module-icon">词</span>
          <div>
            <div class="module-name-row">
              <span class="module-name">词簇</span>
            </div>
            <div class="module-desc">检索全部 ${state.dataset.lexemes.length} 个词项、${state.dataset.clusters.length} 组辨析词簇与陷阱词</div>
          </div>
        </div>
        <span class="module-arrow">→</span>
      </button>

      <button type="button" class="module-card" data-action="go-view" data-val="stats">
        <div class="module-left">
          <span class="module-icon">统</span>
          <div>
            <div class="module-name-row">
              <span class="module-name">统计</span>
              ${revLen > 0 ? `<span class="badge-count">${revLen} 复仇</span>` : ''}
            </div>
            <div class="module-desc">查看 CAT 水位、SRS 熟练度分布与短期错题复仇队列</div>
          </div>
        </div>
        <span class="module-arrow">→</span>
      </button>
    </div>
  `;
}

function renderModeSelectView(state) {
  const lv = Number(state.userState.difficulty_level || 1.5);
  return `
    <div class="subpage-bar">
      <button type="button" class="back-btn" data-action="go-view" data-val="home">← 首页</button>
      <span class="practice-meta">当前水位 <strong class="mono" style="color:#18181b;">Lv.${lv.toFixed(1)}</strong></span>
    </div>

    <div class="hub-header">
      <div>
        <h1 class="hub-title">选择练习模式</h1>
        <p class="hub-sub">选择后直接进入沉浸式纯净做题界面</p>
      </div>
    </div>

    <div class="module-stack">
      <button type="button" class="module-card featured" data-action="start-mode" data-val="adaptive">
        <div class="module-left">
          <span class="module-icon">混</span>
          <div>
            <div class="module-name">自适应混合</div>
            <div class="module-desc">根据 CAT 实时水位动态穿插单选、多选、高考配套题与语境填空</div>
          </div>
        </div>
        <span class="module-arrow">→</span>
      </button>

      <button type="button" class="module-card" data-action="start-mode" data-val="choice">
        <div class="module-left">
          <span class="module-icon">选</span>
          <div>
            <div class="module-name">刷词选择题</div>
            <div class="module-desc">英选中文、看中选英、词性/单复数陷阱、词簇多选与高考语境单选</div>
          </div>
        </div>
        <span class="module-arrow">→</span>
      </button>

      <button type="button" class="module-card" data-action="start-mode" data-val="fill">
        <div class="module-left">
          <span class="module-icon">填</span>
          <div>
            <div class="module-name">语境填空</div>
            <div class="module-desc">语境精准填空、首字母拼写、高考词形转换与高频词组填空</div>
          </div>
        </div>
        <span class="module-arrow">→</span>
      </button>
    </div>
  `;
}

function renderPracticeView(state) {
  const q = state.question;
  const g = state.grade;
  const answered = Boolean(g);

  const topBar = `
    <div class="subpage-bar">
      <div style="display:flex;align-items:center;gap:8px;">
        <button type="button" class="back-btn" data-action="go-view" data-val="mode-select">← 模式</button>
        <span class="practice-meta">
          <span>${MODE_LABELS[state.mode] || '练习'}</span>
          <span>·</span>
          <span>连对 <strong class="mono" style="color:#18181b;">${state.userState.streak_correct}</strong></span>
        </span>
      </div>
      ${
        !answered
          ? `<button type="button" class="top-next-btn" data-action="skip-or-next" title="跳过本题（不计入学习数据）">跳过 →</button>`
          : state.showExplanation
            ? `<button type="button" class="top-next-btn ready" data-action="skip-or-next" title="进入下一题">下一题 →</button>`
            : ''
      }
    </div>
  `;

  if (answered && state.showExplanation) {
    return `${topBar}${renderExplanationCard(q, g)}`;
  }

  const canSpeak =
    q.type === 'en_to_zh_single' ||
    q.type === 'pos_trap_choice' ||
    q.type === 'sentence_context' ||
    q.type === 'exercise_mcq' ||
    answered;

  let promptHtml = '';
  if (q.sentenceParts) {
    const isBlank = q.isBlankSentence || q.type === 'context_fill';
    const mid = isBlank
      ? `<span class="blank-slot mono">${esc(answered ? q.sentenceParts.highlight : state.typed || '______')}</span>`
      : `<span class="hl-word">${esc(q.sentenceParts.highlight)}</span>`;
    promptHtml = `
      <p class="sentence-en">${esc(q.sentenceParts.before)}${mid}${esc(q.sentenceParts.after)}</p>
      ${(q.type === 'context_fill' || answered) && (q.sentenceZh || (q.example && q.example.sentence_zh)) ? `<p class="sentence-zh">${renderZhHighlight(q.sentenceZh || q.example.sentence_zh)}</p>` : ''}
      ${q.promptSubtitle ? `<p class="prompt-sub">${esc(q.promptSubtitle)}</p>` : ''}
    `;
  } else {
    promptHtml = `
      <h1 class="prompt-title">${esc(q.promptTitle)}</h1>
      ${q.promptSubtitle ? `<p class="prompt-sub">${esc(q.promptSubtitle)}</p>` : ''}
    `;
  }

  let interactHtml = '';
  if (q.modeGroup === 'choice') {
    const opts = q.options
      .map((opt, idx) => {
        const sel = state.selectedIds.includes(opt.id);
        const justTapped = state.lastTappedId === opt.id;
        let cls = 'opt-btn';
        if (!answered && sel) cls += ' selected';
        else if (answered) cls += opt.isCorrect ? ' correct' : sel ? ' wrong' : ' dim';
        if (justTapped) cls += ' just-tapped';
        return `
          <button type="button" class="${cls}" data-action="toggle-opt" data-val="${esc(opt.id)}" ${answered ? 'disabled' : ''}>
            <span class="opt-left">
              <span class="opt-idx mono">${idx + 1}</span>
              <span>
                <div class="opt-label">${esc(opt.label)}</div>
                ${answered && opt.sublabel ? `<div class="opt-sub">${esc(opt.sublabel)}</div>` : ''}
              </span>
            </span>
            ${q.isMultiSelect && !answered ? '<span class="checkbox-box"></span>' : ''}
          </button>
        `;
      })
      .join('');

    interactHtml = `
      <div class="options-list">${opts}</div>
      ${
        !answered && q.isMultiSelect
          ? `
            <div class="card-footer">
              <span class="hint-text">多选题：选全所有正确答案后提交</span>
              <button type="button" class="btn-primary" data-action="submit" ${state.selectedIds.length === 0 ? 'disabled' : ''}>确认答案</button>
            </div>
          `
          : ''
      }
    `;
  } else {
    const hintWord = (q.bestAnswers && q.bestAnswers[0]) || q.target.word || '';
    const hintStr = hintWord
      ? hintWord[0] + '_'.repeat(Math.max(1, hintWord.length - 1)) + `（${hintWord.length} 字符）`
      : '';
    interactHtml = `
      <form class="fill-form" id="fill-form">
        <input id="fill-input" class="fill-input mono" type="text" autocomplete="off" autocapitalize="none" spellcheck="false"
          placeholder="输入英文答案（支持原形或句中正确变形）..." value="${esc(state.typed)}" ${answered ? 'disabled' : ''} />
        ${!answered ? `<button type="submit" class="btn-primary" ${!state.typed.trim() ? 'disabled' : ''}>提交</button>` : ''}
      </form>
      ${
        !answered
          ? `
            <div style="margin-top:10px;display:flex;align-items:center;justify-content:space-between;">
              <span class="hint-text">${state.showHint && hintStr ? '首字母提示：<strong class="mono" style="color:#18181b;">' + esc(hintStr) + '</strong>' : '支持近义词三级判题（地道近义词同样算通过）'}</span>
              ${!state.showHint && hintStr ? '<button type="button" class="link-btn" data-action="show-hint">提示首字母</button>' : ''}
            </div>
          `
          : ''
      }
    `;
  }

  const masteryText = answered
    ? q.target.id
      ? `熟练度 ${g.prevMastery} → ${g.newMastery} / 5`
      : '配套精选习题'
    : '';
  const postAnswerBar = answered
    ? `
      <div class="post-answer-row">
        <div class="post-left-box ${g.status}">
          <div class="post-left-top">
            <span class="post-status-title">${g.status === 'perfect' ? '✓ ' : g.status === 'suboptimal' ? '○ ' : '✕ '}${esc(g.headline)}</span>
            <button type="button" class="view-explain-btn" data-action="view-explain">查看解析</button>
          </div>
          <span class="post-status-sub mono">${masteryText}${g.errorDiagnosis ? ' · ' + esc(g.errorDiagnosis) : ''}</span>
        </div>
        <button type="button" class="post-next-btn" data-action="skip-or-next">下一题 →</button>
      </div>
    `
    : '';

  return `
    ${topBar}
    <div class="card">
      <div class="tag-row">
        <div class="tags-left">
          <span class="tag">${esc(q.badgeText)}</span>
          <span class="tag-outline mono">Lv.${q.level}</span>
          ${q.fromRevenge ? '<span class="tag-revenge">错题复仇</span>' : ''}
        </div>
        ${canSpeak ? `<button type="button" class="tts-btn" data-action="speak">朗读</button>` : ''}
      </div>
      <div class="prompt-area">${promptHtml}</div>
      ${interactHtml}
      ${postAnswerBar}
    </div>
  `;
}

function renderExplanationCard(q, g) {
  const notes =
    g.cluster && g.cluster.comparison_notes && g.cluster.comparison_notes.length > 0
      ? g.cluster.comparison_notes
          .map(
            (n) => `
            <div class="cluster-item">
              <div class="cluster-word"><strong class="mono">${esc(n.word)}</strong>${n.pos ? `<span class="pos-chip mono">${esc(n.pos)}</span>` : ''}</div>
              <div style="font-size:13px;color:#52525b;">${esc(n.nuance)}</div>
            </div>
          `
          )
          .join('')
      : g.clusterLexemes.length > 1
        ? g.clusterLexemes
            .map(
              (l) => `
              <div class="cluster-item">
                <div class="cluster-word"><strong class="mono">${esc(l.word)}</strong><span class="pos-chip mono">${esc(l.pos)}</span></div>
                <div style="font-size:13px;color:#52525b;"><strong>${esc(l.meaning_zh)}</strong>${l.nuance_zh ? ' — ' + esc(l.nuance_zh) : ''}</div>
              </div>
            `
            )
            .join('')
        : '';

  const explainEn = q.example
    ? q.example.sentence_en.replace('{{target}}', q.example.target_surface)
    : q.sentenceParts
      ? q.sentenceParts.before + q.sentenceParts.highlight + q.sentenceParts.after
      : '';
  const explainZh = (q.example && q.example.sentence_zh) || q.sentenceZh || '';
  const exampleHtml = explainEn
    ? `
      <div class="explain-example">
        <div style="font-size:11px;color:#a1a1aa;margin-bottom:4px;">语境例句</div>
        <div style="font-size:14px;color:#18181b;font-weight:500;">${esc(explainEn)}</div>
        ${explainZh ? `<div style="font-size:13px;color:#52525b;margin-top:4px;">${renderZhHighlight(explainZh)}</div>` : ''}
      </div>
    `
    : '';

  return `
    <div class="card">
      <div class="explain-top">
        <button type="button" class="back-btn" data-action="back-to-question">← 原题选项</button>
        <button type="button" class="tts-btn" data-action="speak">朗读</button>
      </div>

      <div class="explain-banner ${g.status}">
        <div class="fb-head">
          <h3 class="fb-title">${esc(g.headline)}</h3>
          ${g.errorDiagnosis ? `<span class="fb-pill">错因：${esc(g.errorDiagnosis)}</span>` : ''}
          ${g.archivedNow ? `<span class="fb-pill">已掌握归档</span>` : ''}
          ${g.pushedToRevenge ? `<span class="fb-pill">已入复仇队列（3~6题复考）</span>` : ''}
        </div>
        <div class="fb-meta">
          <span>最佳答案：<strong class="mono" style="color:#18181b;">${esc(g.bestAnswerDisplay)}</strong></span>
          ${g.status !== 'perfect' ? `<span>你的作答：<span class="mono">${esc(g.userAnswerDisplay)}</span></span>` : ''}
          ${q.target.id ? `<span>熟练度：<span class="mono">${g.prevMastery} → ${g.newMastery} / 5</span></span>` : ''}
        </div>
        <p class="fb-detail">${esc(g.detailMessage)}</p>
      </div>

      ${exampleHtml}

      ${
        notes
          ? `
            <div class="explain-cluster">
              <div class="cluster-title">${g.cluster ? '近义词网 / 辨析簇：' + esc(g.cluster.name_zh) : '同词根 / 词性对比'}</div>
              ${g.cluster ? `<div class="cluster-summary">${esc(g.cluster.summary_zh)}</div>` : ''}
              <div class="cluster-list">${notes}</div>
            </div>
          `
          : ''
      }
    </div>
  `;
}

function renderLexiconView(state) {
  const q = state.lexQuery.trim().toLowerCase();
  const f = state.lexFilter;
  const trapLabel = {
    none: '常规',
    pos_bound: '词性绑定',
    plural_shift: '单复数变义',
    ly_adj: '-ly 形容词',
    ly_adv_shift: '-ly 副词变义',
    synonym_nuance: '近义辨析',
  };
  const list = state.dataset.lexemes.filter((l) => {
    if (f === 'ly_trap') {
      if (l.trap_type !== 'ly_adj' && l.trap_type !== 'ly_adv_shift') return false;
    } else if (f === 'high_freq') {
      const tags = l.tags || [];
      if (!tags.includes('core-high-freq') && !tags.includes('polysemy') && !tags.includes('new-curriculum-2025')) {
        return false;
      }
    } else if (f !== 'all' && l.trap_type !== f) {
      return false;
    }
    if (!q) return true;
    return (
      l.word.toLowerCase().includes(q) ||
      l.meaning_zh.includes(q) ||
      (l.trap_note_zh || '').includes(q)
    );
  });

  const filters = [
    ['all', '全部词项'],
    ['high_freq', '高频 / 熟词生义'],
    ['synonym_nuance', '近义词簇'],
    ['pos_bound', '词性强绑定'],
    ['plural_shift', '单复数变义'],
    ['ly_trap', '-ly 陷阱'],
  ];

  const limit = state.lexLimit || 80;
  const visible = list.slice(0, limit);
  const remain = list.length - visible.length;

  return `
    <div class="subpage-bar">
      <button type="button" class="back-btn" data-action="go-view" data-val="home">← 首页</button>
      <span class="practice-meta">共 ${list.length} / ${state.dataset.lexemes.length} 项</span>
    </div>

    <div class="card" style="padding:16px;">
      <input id="lex-search" class="search-input" type="text" placeholder="搜索英文单词、中文释义或陷阱解析..." value="${esc(state.lexQuery)}" />
      <div class="filter-row">
        <div class="filter-chips">
          ${filters.map(([k, lb]) => `<button type="button" class="chip-btn ${f === k ? 'active' : ''}" data-action="lex-filter" data-val="${k}">${lb}</button>`).join('')}
        </div>
      </div>
    </div>

    <div class="lex-list">
      ${
        visible.length === 0
          ? '<div style="padding:32px;text-align:center;color:#a1a1aa;font-size:13px;">没有匹配的词项</div>'
          : visible
              .map((l) => {
                const p = state.progressMap[l.id];
                return `
                  <div class="lex-row">
                    <div class="lex-top">
                      <div>
                        <strong class="mono" style="font-size:15px;">${esc(l.word)}</strong>
                        <span class="pos-chip mono" style="margin-left:6px;">${esc(l.pos)}</span>
                        ${l.phonetic ? `<span class="mono" style="font-size:12px;color:#a1a1aa;margin-left:6px;">${esc(l.phonetic)}</span>` : ''}
                        <span style="font-size:14px;margin-left:8px;">${esc(l.meaning_zh)}</span>
                      </div>
                      <div style="display:flex;gap:6px;align-items:center;">
                        <span class="tag" style="font-size:11px;">${trapLabel[l.trap_type] || '常规'}</span>
                        <span class="pos-chip mono">${p && p.archived ? '已归档' : `熟练度 ${p ? p.mastery : 0}/5`}</span>
                      </div>
                    </div>
                    ${l.trap_note_zh || l.nuance_zh ? `<div style="margin-top:6px;font-size:12px;color:#71717a;">${esc(l.trap_note_zh || l.nuance_zh)}</div>` : ''}
                  </div>
                `;
              })
              .join('')
      }
      ${
        remain > 0
          ? `<div style="padding:14px;text-align:center;border-top:1px solid #f4f4f5;"><button type="button" class="btn-secondary" data-action="lex-more">加载更多（还有 ${remain} 项）</button></div>`
          : ''
      }
    </div>
  `;
}

function renderStatsView(state) {
  const st = state.userState;
  const progs = Object.values(state.progressMap);
  const archCount = progs.filter((p) => p.archived).length;
  const acc =
    st.total_answered > 0
      ? Math.round(((st.total_correct + st.total_suboptimal) / st.total_answered) * 100)
      : 0;
  const buckets = [0, 1, 2, 3, 4, 5].map((lv) => ({
    lv,
    cnt: progs.filter((p) => p.mastery === lv).length,
  }));
  const maxB = Math.max(1, ...buckets.map((b) => b.cnt));
  const lexMap = new Map(state.dataset.lexemes.map((l) => [l.id, l]));

  return `
    <div class="subpage-bar">
      <button type="button" class="back-btn" data-action="go-view" data-val="home">← 首页</button>
      <span class="practice-meta">学习统计</span>
    </div>

    <div class="stat-grid">
      <div class="stat-card">
        <div class="stat-label">当前 CAT 水位</div>
        <div class="stat-val mono">Lv.${Number(st.difficulty_level || 1.5).toFixed(2)}</div>
        <div class="stat-sub">${getDifficultyLabel(st.difficulty_level)}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">累计作答 / 通过率</div>
        <div class="stat-val mono">${st.total_answered}</div>
        <div class="stat-sub">通过率 ${acc}%</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">已学 / 总词项</div>
        <div class="stat-val mono">${progs.length}<span style="font-size:13px;color:#a1a1aa;font-weight:400;"> / ${state.dataset.lexemes.length}</span></div>
        <div class="stat-sub">已掌握归档 ${archCount} 项</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">当前连对 / 复仇队列</div>
        <div class="stat-val mono">${st.streak_correct}</div>
        <div class="stat-sub">待复仇 ${(st.revenge_queue || []).length} 项</div>
      </div>
    </div>

    <div class="card" style="margin-bottom:14px;">
      <div style="font-size:14px;font-weight:600;">SRS 熟练度分布（0 ~ 5）</div>
      <div style="font-size:12px;color:#a1a1aa;margin-top:3px;">达到 5 级自动归档（复习间隔拉长至 90 天）。</div>
      <div style="margin-top:12px;">
        ${buckets
          .map(
            (b) => `
          <div class="bar-row">
            <span class="mono" style="width:62px;color:#52525b;">Lv.${b.lv}${b.lv === 5 ? '(归档)' : ''}</span>
            <div class="bar-track"><div class="bar-fill ${b.lv === 5 ? 'arch' : ''}" style="width:${(b.cnt / maxB) * 100}%"></div></div>
            <span class="mono" style="width:28px;text-align:right;color:#52525b;">${b.cnt}</span>
          </div>
        `
          )
          .join('')}
      </div>
    </div>

    <div class="card" style="margin-bottom:14px;">
      <div style="font-size:14px;font-weight:600;">短期复仇队列</div>
      ${
        (st.revenge_queue || []).length === 0
          ? '<div style="margin-top:8px;font-size:12px;color:#a1a1aa;">当前没有积压错题。答错词项会在 3~6 题内切换题型强制复考。</div>'
          : `
            <div style="margin-top:10px;">
              ${st.revenge_queue
                .map((item) => {
                  const l = lexMap.get(item.lexemeId);
                  if (!l) return '';
                  return `
                    <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid #f4f4f5;font-size:13px;">
                      <div><strong class="mono">${esc(l.word)}</strong> <span class="pos-chip mono">${esc(l.pos)}</span> <span style="color:#71717a;margin-left:4px;">${esc(l.meaning_zh)}</span></div>
                      <span class="pos-chip mono">${item.dueAfter <= 0 ? '下题必出' : item.dueAfter + ' 题后复考'}</span>
                    </div>
                  `;
                })
                .join('')}
            </div>
          `
      }
    </div>

    <div class="card" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
      <div>
        <div style="font-size:14px;font-weight:600;">重置学习进度</div>
        <div style="font-size:12px;color:#a1a1aa;margin-top:2px;">清空当前账号的熟练度与复仇队列，CAT 重置为 1.50。</div>
      </div>
      ${
        !state.confirmReset
          ? '<button type="button" class="btn-secondary" data-action="ask-reset">重置进度</button>'
          : `<div style="display:flex;gap:8px;"><button type="button" class="btn-primary" style="background:#9b3b3b;padding:7px 12px;font-size:12px;" data-action="do-reset">确认清空</button><button type="button" class="btn-secondary" data-action="cancel-reset">取消</button></div>`
      }
    </div>
  `;
}

function renderModal(state, cfg) {
  return `
    <div class="modal-backdrop" id="modal-backdrop">
      <div class="modal">
        <div class="modal-head">
          <h2 class="modal-title">${state.user ? '云端账号状态' : cfg.ready ? (state.authMode === 'login' ? '账号登录' : '注册新账号') : '配置 Supabase 云同步'}</h2>
          <button type="button" class="tts-btn" data-action="close-modal">✕</button>
        </div>
        ${
          state.user
            ? `
              <p style="font-size:13px;color:#52525b;margin:12px 0 0;">当前登录：<strong class="mono">${esc(state.user.email)}</strong></p>
              <p style="font-size:12px;color:#a1a1aa;margin:6px 0 16px;">你的熟练度、复仇队列和 CAT 难度水位已自动同步到 Supabase。</p>
              <button type="button" class="btn-primary" style="width:100%;" data-action="signout">退出登录</button>
            `
            : cfg.ready
              ? `
                <form id="auth-form">
                  <p style="font-size:12px;color:#71717a;margin:8px 0 0;">已连接 Supabase，登录后自动多设备同步进度。</p>
                  <div class="field"><label>邮箱</label><input id="auth-email" type="email" required placeholder="you@example.com" /></div>
                  <div class="field"><label>密码（至少 6 位）</label><input id="auth-pass" type="password" required minlength="6" placeholder="••••••" /></div>
                  ${state.authErr ? `<div class="msg-box err">${esc(state.authErr)}</div>` : ''}
                  ${state.authMsg ? `<div class="msg-box ok">${esc(state.authMsg)}</div>` : ''}
                  <button type="submit" class="btn-primary" style="width:100%;margin-top:14px;" ${state.authLoading ? 'disabled' : ''}>${state.authLoading ? '处理中...' : state.authMode === 'login' ? '登录' : '创建账号'}</button>
                </form>
                <div style="margin-top:12px;display:flex;justify-content:space-between;">
                  <button type="button" class="link-btn" data-action="switch-auth">${state.authMode === 'login' ? '没有账号？注册一个' : '已有账号？直接登录'}</button>
                  <button type="button" class="link-btn" data-action="close-modal">先本地试玩</button>
                </div>
              `
              : `
                <form id="cfg-form">
                  <p style="font-size:12px;color:#71717a;margin:8px 0 0;">填入你的 Supabase URL 与公开的 Publishable Key（<span class="mono">sb_publishable_...</span>）即可开启多账号云同步；不填也可继续本地使用。</p>
                  <div class="field"><label>Project URL</label><input id="cfg-url" type="url" required value="${esc(cfg.url || DEFAULT_SUPABASE_URL)}" /></div>
                  <div class="field"><label>Publishable Key</label><input id="cfg-key" type="text" required placeholder="sb_publishable_..." value="${esc(cfg.key)}" /></div>
                  <button type="submit" class="btn-primary" style="width:100%;margin-top:14px;">保存并连接云端</button>
                </form>
              `
        }
      </div>
    </div>
  `;
}
