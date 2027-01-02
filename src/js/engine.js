import { SRS_CONFIG, CAT_CONFIG } from './config.js';
import { SYNONYM_FALLBACK_MAP } from '../data/synonyms.js';

export function createInitialState() {
  return {
    difficulty_level: CAT_CONFIG.INITIAL_LEVEL,
    streak_correct: 0,
    streak_wrong: 0,
    total_answered: 0,
    total_correct: 0,
    total_suboptimal: 0,
    revenge_queue: [],
  };
}

export function createInitialProgress(lexemeId) {
  return {
    lexeme_id: lexemeId,
    mastery: 0,
    archived: false,
    correct_count: 0,
    suboptimal_count: 0,
    wrong_count: 0,
    consecutive_correct: 0,
    last_question_type: '',
    last_reviewed_at: null,
    next_review_at: new Date().toISOString(),
  };
}

export function applySrsReview(prev, lexemeId, status, qType) {
  const cur = prev || createInitialProgress(lexemeId);
  let mastery = cur.mastery;
  let consec = cur.consecutive_correct;
  let shouldRevenge = false;

  if (status === 'perfect') {
    consec += 1;
    const step = consec >= 3 && cur.mastery >= 2 ? 2 : 1;
    mastery = Math.min(SRS_CONFIG.MAX_MASTERY, cur.mastery + step);
  } else if (status === 'suboptimal') {
    consec += 1;
    mastery =
      cur.mastery < 3 ? cur.mastery + 1 : Math.min(SRS_CONFIG.MAX_MASTERY - 1, cur.mastery);
  } else {
    consec = 0;
    mastery = Math.max(0, cur.mastery - 2);
    shouldRevenge = true;
  }

  const archived = mastery >= SRS_CONFIG.MAX_MASTERY;
  const archivedNow = !cur.archived && archived;
  const baseHours = SRS_CONFIG.INTERVAL_HOURS[mastery] || 12;
  const hours = status === 'suboptimal' ? Math.max(4, baseHours * 0.6) : baseHours;
  const now = new Date();
  const nextReview = new Date(now.getTime() + hours * 3600 * 1000).toISOString();

  return {
    updated: {
      lexeme_id: lexemeId,
      mastery,
      archived,
      correct_count: cur.correct_count + (status === 'perfect' ? 1 : 0),
      suboptimal_count: cur.suboptimal_count + (status === 'suboptimal' ? 1 : 0),
      wrong_count: cur.wrong_count + (status === 'wrong' ? 1 : 0),
      consecutive_correct: consec,
      last_question_type: qType,
      last_reviewed_at: now.toISOString(),
      next_review_at: nextReview,
    },
    archivedNow,
    shouldRevenge,
  };
}

export function updateRevengeQueue(queue, lexemeId, status, qType, reason) {
  const next = (queue || [])
    .filter((item) => item.lexemeId !== lexemeId)
    .map((item) => Object.assign({}, item, { dueAfter: Math.max(0, item.dueAfter - 1) }));
  if (status === 'wrong' && lexemeId) {
    const span = SRS_CONFIG.REVENGE_DELAY_MAX - SRS_CONFIG.REVENGE_DELAY_MIN + 1;
    const delay = SRS_CONFIG.REVENGE_DELAY_MIN + Math.floor(Math.random() * span);
    next.push({ lexemeId, dueAfter: delay, avoidType: qType, reason });
  }
  if (next.length > SRS_CONFIG.MAX_REVENGE_QUEUE_SIZE) {
    next.sort((a, b) => a.dueAfter - b.dueAfter);
    return next.slice(0, SRS_CONFIG.MAX_REVENGE_QUEUE_SIZE);
  }
  return next;
}

export function applyCatUpdate(st, status) {
  let lv = Number(st.difficulty_level || 1.5);
  let sc = st.streak_correct || 0;
  let sw = st.streak_wrong || 0;
  if (status === 'perfect') {
    sc += 1;
    sw = 0;
    lv = Math.min(
      CAT_CONFIG.MAX_LEVEL,
      lv +
        CAT_CONFIG.PERFECT_STEP_BASE +
        (sc >= CAT_CONFIG.STREAK_BONUS_AT ? CAT_CONFIG.STREAK_BONUS_STEP : 0)
    );
  } else if (status === 'suboptimal') {
    sc += 1;
    sw = 0;
    lv = Math.min(CAT_CONFIG.MAX_LEVEL, lv + CAT_CONFIG.SUBOPTIMAL_STEP);
  } else {
    sw += 1;
    sc = 0;
    lv = Math.max(
      CAT_CONFIG.MIN_LEVEL,
      lv - CAT_CONFIG.WRONG_DROP_BASE - (sw >= 2 ? CAT_CONFIG.WRONG_STREAK_EXTRA : 0)
    );
  }
  return Object.assign({}, st, {
    difficulty_level: Number(lv.toFixed(2)),
    streak_correct: sc,
    streak_wrong: sw,
    total_answered: (st.total_answered || 0) + 1,
    total_correct: (st.total_correct || 0) + (status === 'perfect' ? 1 : 0),
    total_suboptimal: (st.total_suboptimal || 0) + (status === 'suboptimal' ? 1 : 0),
  });
}

export function getDifficultyLabel(lv) {
  if (lv < 1.65) return 'Lv.1 基础识别';
  if (lv < 2.45) return 'Lv.2 词性词形';
  if (lv < 3.25) return 'Lv.3 陷阱辨析';
  return 'Lv.4 语境实战';
}

function sampleTargetTier(lv) {
  const sigma = 0.85;
  const tiers = [1, 2, 3, 4];
  const weights = tiers.map((t) => Math.exp(-((t - lv) ** 2) / (2 * sigma * sigma)) + 0.04);
  const total = weights.reduce((a, b) => a + b, 0);
  let r = Math.random() * total;
  for (let i = 0; i < tiers.length; i++) {
    r -= weights[i];
    if (r <= 0) return tiers[i];
  }
  return 2;
}

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function splitSentence(sentenceEn, targetSurface) {
  if (sentenceEn.includes('{{target}}')) {
    const [before, after] = sentenceEn.split('{{target}}');
    return { before, highlight: targetSurface, after: after || '' };
  }
  if (sentenceEn.includes('___')) {
    const idx = sentenceEn.indexOf('___');
    return {
      before: sentenceEn.slice(0, idx),
      highlight: targetSurface,
      after: sentenceEn.slice(idx + 3),
    };
  }
  return { before: sentenceEn + ' ', highlight: targetSurface, after: '' };
}

function levenshtein(a, b) {
  const dp = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
  for (let i = 0; i <= a.length; i++) dp[i][0] = i;
  for (let j = 0; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
      );
    }
  }
  return dp[a.length][b.length];
}

function buildExerciseQuestion(ex, lexemeMap, clusterMap) {
  const lex = ex.lexeme_id ? lexemeMap.get(ex.lexeme_id) || null : null;
  const fallbackTarget = lex || {
    id: null,
    word: ex.answer || ex.target_word || '',
    base_word: (ex.base_word || ex.target_word || ex.answer || '').toLowerCase(),
    pos: '',
    phonetic: '',
    meaning_zh: ex.explanation_zh || '',
    cluster_id: null,
    trap_type: 'none',
    accepted_synonyms: ex.accepted_synonyms || [],
  };
  const cluster = fallbackTarget.cluster_id ? clusterMap.get(fallbackTarget.cluster_id) || null : null;

  if (ex.type === 'mcq' && Array.isArray(ex.options) && ex.options.length >= 2) {
    const ansLower = (ex.answer || '').trim().toLowerCase();
    const optMeanings = ex.option_meanings || {};
    const options = shuffle(
      ex.options.map((opt, idx) => ({
        id: `${ex.id}_opt_${idx}`,
        label: opt,
        sublabel: optMeanings[opt] || '',
        isCorrect: opt.trim().toLowerCase() === ansLower,
      }))
    );
    return {
      id: 'q_' + ex.id + '_' + Math.random().toString(36).slice(2, 5),
      exerciseId: ex.id,
      type: 'exercise_mcq',
      level: 3,
      modeGroup: 'choice',
      isMultiSelect: false,
      fromRevenge: false,
      target: fallbackTarget,
      cluster,
      example: null,
      badgeText: `高考配套单选 · L${ex.lesson || ''}`,
      promptTitle: '',
      promptSubtitle: '结合句子语境选出最贴切的词汇',
      sentenceParts: splitSentence(ex.prompt, ex.answer),
      sentenceZh: ex.translation_zh || '',
      isBlankSentence: true,
      options,
      correctDisplayText: ex.answer,
      explanationZh: ex.explanation_zh,
    };
  }

  const badgeMap = {
    spelling_cloze: `首字母语境拼写 · L${ex.lesson || ''}`,
    word_form: `高考词形转换 · L${ex.lesson || ''}`,
    phrase_cloze: `高频词组填空 · L${ex.lesson || ''}`,
  };
  const subMap = {
    spelling_cloze: ex.first_letter
      ? `根据首字母「${ex.first_letter}」和句意拼写完整单词`
      : '根据句意拼写完整单词',
    word_form: ex.base_word
      ? `用所给词「${ex.base_word}」的适当形式填空`
      : '填写括号内所给词的正确形式',
    phrase_cloze: '填写贴合语境的高频固定搭配/词组',
  };

  const bestAnswers = Array.from(
    new Set([ex.answer.toLowerCase(), (ex.target_word || '').toLowerCase()].filter(Boolean))
  );
  const acceptableAnswers = (ex.accepted_synonyms || []).map((w) => ({
    word: w.toLowerCase(),
    explanation: `${w} 在此语境意思相近，已判定通过！原参考答案为 ${ex.answer}。`,
  }));

  return {
    id: 'q_' + ex.id + '_' + Math.random().toString(36).slice(2, 5),
    exerciseId: ex.id,
    type: 'exercise_' + ex.type,
    level: ex.type === 'word_form' ? 4 : 3,
    modeGroup: 'fill',
    isMultiSelect: false,
    fromRevenge: false,
    target: fallbackTarget,
    cluster,
    example: null,
    badgeText: badgeMap[ex.type] || '高考配套填空',
    promptTitle: '',
    promptSubtitle: subMap[ex.type] || '结合语境填写正确答案',
    sentenceParts: splitSentence(ex.prompt, ex.answer),
    sentenceZh: ex.translation_zh || '',
    isBlankSentence: true,
    bestAnswers,
    acceptableAnswers,
    correctDisplayText: ex.answer,
    explanationZh: ex.explanation_zh,
  };
}

export function generateNextQuestion(
  dataset,
  progressMap,
  userState,
  mode,
  recentIds,
  skipLexemeId = null,
  recentExerciseIds = [],
  skipExerciseId = null
) {
  const { lexemes, clusters, examples, exercises = [] } = dataset;
  const clusterMap = new Map(clusters.map((c) => [c.id, c]));
  const lexemeMap = new Map(lexemes.map((l) => [l.id, l]));
  const exMap = new Map();
  for (const e of examples) {
    if (!exMap.has(e.lexeme_id)) exMap.set(e.lexeme_id, []);
    exMap.get(e.lexeme_id).push(e);
  }

  // 若用户跳过未作答题目，临时避开当前词（不改动复仇队列与用户统计数据）
  const dueRev =
    (userState.revenge_queue || [])
      .filter((x) => x.dueAfter <= 0 && x.lexemeId !== skipLexemeId)
      .sort((a, b) => a.dueAfter - b.dueAfter)[0] || null;
  let target = null;
  let fromRevenge = false;
  let avoidType = null;
  if (dueRev) {
    target = lexemeMap.get(dueRev.lexemeId) || null;
    if (target) {
      fromRevenge = true;
      avoidType = dueRev.avoidType;
    }
  }

  let targetTier = sampleTargetTier(userState.difficulty_level);
  if (mode === 'fill') targetTier = Math.random() < 0.65 ? 4 : 3;
  else if (mode === 'choice' && targetTier === 4) targetTier = 3;

  // 非复仇队列时，按比例穿插 129 道高考配套精选习题（单选 / 首字母拼写 / 词形转换 / 词组填空）
  if (!fromRevenge && exercises.length > 0) {
    const recentExSet = new Set(recentExerciseIds || []);
    if (skipExerciseId) recentExSet.add(skipExerciseId);
    const wantChoiceEx =
      (mode === 'choice' && Math.random() < 0.25) ||
      (mode === 'adaptive' && targetTier >= 2 && Math.random() < 0.18);
    const wantFillEx =
      (mode === 'fill' && Math.random() < 0.38) ||
      (mode === 'adaptive' && targetTier >= 3 && Math.random() < 0.18);

    if (wantChoiceEx) {
      const pool = exercises.filter((x) => x.type === 'mcq' && !recentExSet.has(x.id));
      if (pool.length > 0) {
        return buildExerciseQuestion(pickRandom(pool), lexemeMap, clusterMap);
      }
    } else if (wantFillEx) {
      const pool = exercises.filter((x) => x.type !== 'mcq' && !recentExSet.has(x.id));
      if (pool.length > 0) {
        return buildExerciseQuestion(pickRandom(pool), lexemeMap, clusterMap);
      }
    }
  }

  if (!target) {
    const now = Date.now();
    const active = lexemes.filter((l) => !(progressMap[l.id] && progressMap[l.id].archived));
    const pool = active.length > 0 ? active : lexemes;
    const excludeSet = new Set(recentIds);
    if (skipLexemeId) excludeSet.add(skipLexemeId);
    const nonRec = pool.filter((l) => !excludeSet.has(l.id));
    const base = nonRec.length >= 6 ? nonRec : pool.filter((l) => l.id !== skipLexemeId);
    const safeBase = base.length > 0 ? base : pool;
    const filtered =
      mode === 'fill'
        ? safeBase.filter((l) => (exMap.get(l.id) || []).length > 0 || l.cluster_id)
        : safeBase;
    const workPool = filtered.length > 0 ? filtered : safeBase;

    const HIGH_VALUE_TAGS = new Set([
      'core-high-freq',
      'polysemy',
      'confusable_form',
      'plural_shift',
      'new-curriculum-2025',
    ]);

    const weighted = workPool.map((lex) => {
      const p = progressMap[lex.id];
      const isDue = p && !p.archived && new Date(p.next_review_at).getTime() <= now;
      let w = Math.max(0.2, 2.2 - Math.abs(lex.difficulty_tier - targetTier) * 0.65);
      if (isDue) w *= 2.5;
      if (!p) w *= 1.3;
      if (p && p.wrong_count > p.correct_count) w *= 1.7;
      if (lex.trap_type && lex.trap_type !== 'none') w *= 1.45;
      if (Array.isArray(lex.tags) && lex.tags.some((t) => HIGH_VALUE_TAGS.has(t))) w *= 1.5;
      if ((exMap.get(lex.id) || []).length > 0) w *= 1.35;
      return { lex, w };
    });
    let r = Math.random() * weighted.reduce((s, x) => s + x.w, 0);
    target = weighted[0].lex;
    for (const x of weighted) {
      r -= x.w;
      if (r <= 0) {
        target = x.lex;
        break;
      }
    }
  }

  const cluster = target.cluster_id ? clusterMap.get(target.cluster_id) || null : null;
  const exList = exMap.get(target.id) || [];
  const example = exList.length > 0 ? pickRandom(exList) : null;

  const clusterMembers = cluster ? lexemes.filter((l) => l.cluster_id === cluster.id) : [];
  const canMulti =
    cluster &&
    cluster.category === 'synonym' &&
    new Set(clusterMembers.map((m) => m.word.toLowerCase())).size >= 2;
  const isTrap = ['pos_bound', 'plural_shift', 'ly_adj', 'ly_adv_shift'].includes(target.trap_type);

  let cands = [];
  if (mode === 'fill') {
    if (example) cands.push('context_fill', 'context_fill');
    cands.push('constrained_fill');
  } else if (mode === 'choice') {
    if (targetTier >= 3 && canMulti) cands.push('zh_to_en_multi', 'zh_to_en_multi');
    if (isTrap) cands.push('pos_trap_choice', 'pos_trap_choice');
    if (example) cands.push('sentence_context');
    cands.push('en_to_zh_single', 'zh_to_en_single');
  } else {
    if (targetTier === 1) {
      cands = ['en_to_zh_single', 'zh_to_en_single'];
      if (isTrap && Math.random() < 0.35) cands.push('pos_trap_choice');
    } else if (targetTier === 2) {
      cands = ['en_to_zh_single', 'zh_to_en_single'];
      if (isTrap) cands.push('pos_trap_choice', 'pos_trap_choice');
      if (example) cands.push('sentence_context', 'sentence_context');
    } else if (targetTier === 3) {
      if (canMulti) cands.push('zh_to_en_multi', 'zh_to_en_multi');
      if (isTrap) cands.push('pos_trap_choice', 'pos_trap_choice');
      if (example) cands.push('sentence_context');
      cands.push('constrained_fill');
    } else {
      if (example) cands.push('context_fill', 'context_fill', 'context_fill');
      cands.push('constrained_fill');
      if (canMulti) cands.push('zh_to_en_multi');
    }
  }
  if (avoidType) {
    const sw = cands.filter((t) => t !== avoidType);
    if (sw.length > 0) cands = sw;
  }
  const qType = pickRandom(cands.length > 0 ? cands : ['en_to_zh_single']);

  const siblings = lexemes.filter(
    (l) =>
      l.id !== target.id &&
      (l.base_word.toLowerCase() === target.base_word.toLowerCase() ||
        l.word.toLowerCase() === target.word.toLowerCase())
  );
  const sameClusterOthers = cluster
    ? lexemes.filter((l) => l.cluster_id === cluster.id && l.id !== target.id)
    : [];

  const targetAccSyns = (target.accepted_synonyms || []).map((w) => ({
    word: w.toLowerCase(),
    explanation: `${w} 与 ${target.word} 在该语境下意思相近，已判定通过！`,
  }));

  if (qType === 'context_fill' && example) {
    const bestAnswers = Array.from(
      new Set([target.word.toLowerCase(), example.target_surface.toLowerCase()])
    );
    const accFromIds = (example.acceptable_lexeme_ids || [])
      .map((id) => {
        const lx = lexemeMap.get(id);
        if (!lx) return null;
        return {
          word: lx.word.toLowerCase(),
          lexemeId: lx.id,
          explanation:
            (example.suboptimal_explanations && example.suboptimal_explanations[id]) ||
            `${lx.word} 语义相近，但当前语境下 ${target.word} 更地道。`,
        };
      })
      .filter(Boolean);
    const accFromWords = (example.accepted_synonyms || []).map((w) => ({
      word: w.toLowerCase(),
      explanation: `${w} 语义相近，已判定通过！当前语境用 ${target.word} 更地道。`,
    }));
    const acceptableAnswers = [...accFromIds, ...accFromWords, ...targetAccSyns];

    return {
      id: 'q_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      type: 'context_fill',
      level: 4,
      modeGroup: 'fill',
      isMultiSelect: false,
      fromRevenge,
      target,
      cluster,
      example,
      badgeText: '语境精准填空',
      promptTitle: example.sentence_zh,
      promptSubtitle: `填写最贴合【${example.prompt_zh_highlight}】语境的英文词（词性：${target.pos}）`,
      posConstraint: target.pos,
      sentenceParts: splitSentence(example.sentence_en, example.target_surface),
      isBlankSentence: true,
      bestAnswers,
      acceptableAnswers,
      correctDisplayText:
        example.target_surface.toLowerCase() === target.word.toLowerCase()
          ? `${target.word} (${target.pos})`
          : `${example.target_surface}（原形 ${target.word}，${target.pos}）`,
      explanationZh: example.explanation_zh,
    };
  }

  if (qType === 'constrained_fill') {
    const hasPos =
      target.trap_type === 'pos_bound' ||
      target.trap_type === 'plural_shift' ||
      Math.random() < 0.6;
    const pool =
      cluster && cluster.category === 'synonym'
        ? lexemes.filter((l) => l.cluster_id === cluster.id)
        : [target];
    const valid = hasPos ? pool.filter((l) => l.pos === target.pos) : pool;
    const bestAnswers = Array.from(
      new Set(valid.map((l) => l.word.toLowerCase()).concat(target.word.toLowerCase()))
    );
    const meaning =
      !hasPos && cluster && cluster.category === 'synonym' ? cluster.name_zh : target.meaning_zh;
    return {
      id: 'q_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      type: 'constrained_fill',
      level: hasPos ? 4 : 3,
      modeGroup: 'fill',
      isMultiSelect: false,
      fromRevenge,
      target,
      cluster,
      example,
      badgeText: hasPos ? `词性约束填空 · ${target.pos}` : '词义拼写填空',
      promptTitle: hasPos ? `【${target.pos}】${meaning}` : meaning,
      promptSubtitle: hasPos
        ? `仅接受 ${target.pos} 词性的准确拼写`
        : '不限词性，写出任意符合该词义的英文词即可',
      posConstraint: hasPos ? target.pos : null,
      bestAnswers,
      acceptableAnswers: targetAccSyns,
      correctDisplayText: bestAnswers.join(' / '),
      explanationZh:
        target.trap_note_zh ||
        target.nuance_zh ||
        `${target.word} (${target.pos}) 意为「${target.meaning_zh}」。`,
    };
  }

  if (qType === 'zh_to_en_multi' && cluster) {
    const uniq = [];
    const seen = new Set();
    for (const m of shuffle(clusterMembers)) {
      const k = m.word.toLowerCase();
      if (!seen.has(k)) {
        seen.add(k);
        uniq.push(m);
      }
      if (uniq.length >= 3) break;
    }
    const dists = shuffle(
      lexemes.filter((l) => l.cluster_id !== cluster.id && !seen.has(l.word.toLowerCase()))
    ).slice(0, Math.max(2, 5 - uniq.length));
    const options = shuffle([
      ...uniq.map((l) => ({
        id: l.id,
        label: l.word,
        sublabel: `${l.pos} ${l.meaning_zh}`,
        isCorrect: true,
      })),
      ...dists.map((l) => ({
        id: l.id,
        label: l.word,
        sublabel: `${l.pos} ${l.meaning_zh}`,
        isCorrect: false,
        trapReason: `${l.word} (${l.pos}) 意为「${l.meaning_zh}」，不属于「${cluster.name_zh}」词簇。`,
      })),
    ]);
    return {
      id: 'q_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      type: 'zh_to_en_multi',
      level: 3,
      modeGroup: 'choice',
      isMultiSelect: true,
      fromRevenge,
      target,
      cluster,
      example,
      badgeText: '近义词簇 · 多选',
      promptTitle: cluster.name_zh,
      promptSubtitle: '多选题：请选出所有可表达该核心词义的英文词（需选全）',
      options,
      correctDisplayText: uniq.map((l) => `${l.word} (${l.pos})`).join('、'),
      explanationZh: cluster.summary_zh,
    };
  }

  if (qType === 'sentence_context' && example) {
    const dists = [];
    for (const s of siblings) {
      dists.push({
        lex: s,
        reason:
          s.pos !== target.pos
            ? `词性看错：句中作 ${target.pos}（${target.meaning_zh}），而非 ${s.pos}（${s.meaning_zh}）。`
            : `单复数/词形混淆：${s.word} 意为「${s.meaning_zh}」。`,
      });
    }
    for (const o of sameClusterOthers) {
      if (dists.length >= 3) break;
      if (o.meaning_zh !== target.meaning_zh || o.pos !== target.pos) {
        dists.push({ lex: o, reason: `该选项是 ${o.word} (${o.pos}) 的词义。` });
      }
    }
    for (const f of shuffle(
      lexemes.filter(
        (l) =>
          l.id !== target.id &&
          !dists.some((d) => d.lex.id === l.id) &&
          l.meaning_zh !== target.meaning_zh
      )
    )) {
      if (dists.length >= 3) break;
      dists.push({ lex: f, reason: `干扰项为 ${f.word} (${f.pos}) 的词义。` });
    }
    const options = shuffle([
      { id: target.id, label: `【${target.pos}】${target.meaning_zh}`, sublabel: `${target.word} (${target.pos})`, isCorrect: true },
      ...dists.slice(0, 3).map((d) => ({
        id: d.lex.id,
        label: `【${d.lex.pos}】${d.lex.meaning_zh}`,
        sublabel: `${d.lex.word} (${d.lex.pos})`,
        isCorrect: false,
        trapReason: d.reason,
      })),
    ]);
    return {
      id: 'q_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      type: 'sentence_context',
      level: siblings.length > 0 ? 3 : 2,
      modeGroup: 'choice',
      isMultiSelect: false,
      fromRevenge,
      target,
      cluster,
      example,
      badgeText: '句内语境判定',
      promptTitle: '判断句中高亮词的准确词性与词义',
      promptSubtitle: '结合前后语法成分与搭配进行判定',
      sentenceParts: splitSentence(example.sentence_en, example.target_surface),
      options,
      correctDisplayText: `【${target.pos}】${target.meaning_zh}`,
      explanationZh: example.explanation_zh,
    };
  }

  if (qType === 'pos_trap_choice' && target.trap_type === 'ly_adj') {
    const fakeAdv = `【adv.】${target.meaning_zh.replace(/的$/, '')}地`;
    const fillers = shuffle(
      lexemes.filter((l) => l.id !== target.id && l.trap_type !== 'ly_adj')
    ).slice(0, 2);
    const options = shuffle([
      { id: target.id, label: `【${target.pos}】${target.meaning_zh}`, isCorrect: true },
      {
        id: target.id + '_fake_adv',
        label: fakeAdv,
        isCorrect: false,
        trapReason: `-ly 词缀陷阱：${target.word} 以 -ly 结尾但它是形容词（adj.），不是副词！`,
      },
      ...fillers.map((l) => ({
        id: l.id,
        label: `【${l.pos}】${l.meaning_zh}`,
        isCorrect: false,
        trapReason: `该释义属于 ${l.word} (${l.pos})。`,
      })),
    ]);
    const phPrefix = target.phonetic ? `${target.phonetic} · ` : '';
    return {
      id: 'q_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      type: 'pos_trap_choice',
      level: 3,
      modeGroup: 'choice',
      isMultiSelect: false,
      fromRevenge,
      target,
      cluster,
      example,
      badgeText: '-ly 词形陷阱',
      promptTitle: target.word,
      promptSubtitle: `${phPrefix}警惕词缀误导，选出正确词性与词义`,
      options,
      correctDisplayText: `【${target.pos}】${target.meaning_zh}`,
      explanationZh: target.trap_note_zh || `${target.word} 是典型的「名词 + ly → 形容词」结构。`,
    };
  }

  if (qType === 'zh_to_en_single') {
    const prio = shuffle([...siblings, ...sameClusterOthers]).filter(
      (l) => l.word.toLowerCase() !== target.word.toLowerCase()
    );
    const dists = [];
    const seen = new Set([target.word.toLowerCase()]);
    for (const d of prio) {
      if (!seen.has(d.word.toLowerCase())) {
        seen.add(d.word.toLowerCase());
        dists.push(d);
      }
      if (dists.length >= 2) break;
    }
    for (const o of shuffle(lexemes)) {
      if (dists.length >= 3) break;
      if (!seen.has(o.word.toLowerCase())) {
        seen.add(o.word.toLowerCase());
        dists.push(o);
      }
    }
    const options = shuffle([
      {
        id: target.id,
        label: target.word,
        sublabel: `${target.pos}${target.phonetic ? ' ' + target.phonetic : ''}`,
        isCorrect: true,
      },
      ...dists.map((d) => ({
        id: d.id,
        label: d.word,
        sublabel: `${d.pos} ${d.meaning_zh}`,
        isCorrect: false,
        trapReason:
          d.base_word === target.base_word
            ? `单复数/词形混淆：${d.word} (${d.pos}) 意为「${d.meaning_zh}」。`
            : `${d.word} (${d.pos}) 意为「${d.meaning_zh}」。`,
      })),
    ]);
    return {
      id: 'q_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      type: 'zh_to_en_single',
      level: target.difficulty_tier <= 2 ? 1 : 2,
      modeGroup: 'choice',
      isMultiSelect: false,
      fromRevenge,
      target,
      cluster,
      example,
      badgeText: '看中选英 · 单选',
      promptTitle: `【${target.pos}】${target.meaning_zh}`,
      promptSubtitle: target.nuance_zh ? `语境提示：${target.nuance_zh}` : '选出最匹配的英文词项',
      posConstraint: target.pos,
      options,
      correctDisplayText: `${target.word} (${target.pos})`,
      explanationZh:
        target.trap_note_zh ||
        target.nuance_zh ||
        `${target.word} (${target.pos}) 意为「${target.meaning_zh}」。`,
    };
  }

  // 默认：词性强绑定 / 单复数变义 / 基础英选中文
  const isPlural = target.trap_type === 'plural_shift';
  const isLyAdv = target.trap_type === 'ly_adv_shift';
  const sibOpts = siblings.slice(0, 2).map((s) => ({
    id: s.id,
    label: s.meaning_zh,
    sublabel: `${s.word} (${s.pos})`,
    isCorrect: false,
    trapReason: isPlural
      ? `单复数变义混淆：「${s.meaning_zh}」是 ${s.word} (${s.pos}) 的意思，题干考的是 ${target.word}！`
      : isLyAdv
        ? `近形副词混淆：「${s.meaning_zh}」是 ${s.word} 的意思！`
        : `词性看错：「${s.meaning_zh}」是 ${s.word} 作【${s.pos}】时的意思，本题限定【${target.pos}】！`,
  }));
  const fillers = shuffle(
    lexemes.filter(
      (l) =>
        l.id !== target.id &&
        !siblings.some((s) => s.id === l.id) &&
        l.meaning_zh !== target.meaning_zh
    )
  )
    .slice(0, 3 - sibOpts.length)
    .map((l) => ({
      id: l.id,
      label: l.meaning_zh,
      sublabel: `${l.word} (${l.pos})`,
      isCorrect: false,
      trapReason: `干扰项为 ${l.word} (${l.pos})。`,
    }));
  const options = shuffle([
    {
      id: target.id,
      label: target.meaning_zh,
      sublabel: `${target.word} (${target.pos})`,
      isCorrect: true,
    },
    ...sibOpts,
    ...fillers,
  ]);
  const badge = isPlural
    ? '单复数变义陷阱'
    : isLyAdv
      ? '近形副词陷阱'
      : sibOpts.length > 0
        ? '词性强绑定 · 英选中文'
        : '基础识别 · 英选中文';
  const phPrefix = target.phonetic ? `${target.phonetic} · ` : '';
  return {
    id: 'q_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
    type: qType === 'pos_trap_choice' ? 'pos_trap_choice' : 'en_to_zh_single',
    level: isPlural || isLyAdv ? 3 : sibOpts.length > 0 ? 2 : 1,
    modeGroup: 'choice',
    isMultiSelect: false,
    fromRevenge,
    target,
    cluster,
    example,
    badgeText: badge,
    promptTitle: `【${target.pos}】${target.word}`,
    promptSubtitle: `${phPrefix}严格对应词性与单复数形态选择释义`,
    posConstraint: target.pos,
    options,
    correctDisplayText: target.meaning_zh,
    explanationZh:
      target.trap_note_zh ||
      target.nuance_zh ||
      `${target.word} (${target.pos}) 意为「${target.meaning_zh}」。`,
  };
}

export function gradeAnswer(q, selectedIds, typedAnswer, dataset, prevMastery) {
  const clusterLexemes = q.cluster
    ? dataset.lexemes.filter((l) => l.cluster_id === q.cluster.id)
    : q.target.base_word
      ? dataset.lexemes.filter((l) => l.base_word.toLowerCase() === q.target.base_word.toLowerCase())
      : [];

  if (q.modeGroup === 'choice') {
    const correctIds = q.options.filter((o) => o.isCorrect).map((o) => o.id);
    const chosenSet = new Set(selectedIds);
    const exact = chosenSet.size === correctIds.length && correctIds.every((id) => chosenSet.has(id));
    const userDisplay =
      q.options
        .filter((o) => chosenSet.has(o.id))
        .map((o) => o.label)
        .join('、') || '（未作答）';
    if (exact) {
      return {
        status: 'perfect',
        headline: '完全正确',
        detailMessage: q.explanationZh,
        bestAnswerDisplay: q.correctDisplayText,
        userAnswerDisplay: userDisplay,
        cluster: q.cluster,
        clusterLexemes,
        prevMastery,
      };
    }
    const wrongChosen = q.options.filter((o) => chosenSet.has(o.id) && !o.isCorrect);
    const missed = q.options.filter((o) => !chosenSet.has(o.id) && o.isCorrect);
    let diag = '选项判断失误';
    let detail = q.explanationZh;
    if (q.isMultiSelect) {
      diag = wrongChosen.length === 0 && missed.length > 0 ? '多选漏选' : '多选错选/混选';
      detail =
        missed.length > 0 && wrongChosen.length === 0
          ? `漏选了：${missed.map((m) => m.label).join('、')}。${q.explanationZh}`
          : `${(wrongChosen[0] && wrongChosen[0].trapReason) || ''} ${q.explanationZh}`;
    } else if (wrongChosen[0] && wrongChosen[0].trapReason) {
      const r = wrongChosen[0].trapReason;
      diag = r.includes('词性')
        ? '词性看错'
        : r.includes('单复数')
          ? '单复数变义混淆'
          : r.includes('-ly')
            ? '-ly 词缀陷阱'
            : r.includes('词形') || r.includes('近形')
              ? '近形词混淆'
              : '语境/释义混淆';
      detail = `${r} ${q.explanationZh}`;
    }
    return {
      status: 'wrong',
      headline: '回答有误',
      detailMessage: detail,
      errorDiagnosis: diag,
      bestAnswerDisplay: q.correctDisplayText,
      userAnswerDisplay: userDisplay,
      cluster: q.cluster,
      clusterLexemes,
      prevMastery,
    };
  }

  const norm = (typedAnswer || '').trim().toLowerCase().replace(/\s+/g, ' ');
  const best = (q.bestAnswers || []).map((x) => x.toLowerCase());
  if (norm && best.includes(norm)) {
    return {
      status: 'perfect',
      headline: '完全正确 · 语境精准',
      detailMessage: q.explanationZh,
      bestAnswerDisplay: q.correctDisplayText,
      userAnswerDisplay: typedAnswer.trim(),
      cluster: q.cluster,
      clusterLexemes,
      prevMastery,
    };
  }
  const acc = (q.acceptableAnswers || []).find((a) => a.word.toLowerCase() === norm);
  if (acc) {
    return {
      status: 'suboptimal',
      headline: '算对但次优（已通过）',
      detailMessage: acc.explanation,
      bestAnswerDisplay: q.correctDisplayText,
      userAnswerDisplay: typedAnswer.trim(),
      cluster: q.cluster,
      clusterLexemes,
      prevMastery,
    };
  }
  const fbMap = SYNONYM_FALLBACK_MAP[(q.target.word || '').toLowerCase()];
  if (fbMap && fbMap[norm]) {
    return {
      status: 'suboptimal',
      headline: '算对但次优（已通过）',
      detailMessage: fbMap[norm],
      bestAnswerDisplay: q.correctDisplayText,
      userAnswerDisplay: typedAnswer.trim(),
      cluster: q.cluster,
      clusterLexemes,
      prevMastery,
    };
  }
  if (q.cluster && norm) {
    const same = clusterLexemes.find(
      (l) => l.id !== q.target.id && l.word.toLowerCase() === norm && l.pos === q.target.pos
    );
    if (same) {
      return {
        status: 'suboptimal',
        headline: '算对但次优（已通过）',
        detailMessage: `「${same.word}」意思相近（${same.nuance_zh || same.meaning_zh}），但当前语境用「${q.target.word}」更地道。`,
        bestAnswerDisplay: q.correctDisplayText,
        userAnswerDisplay: typedAnswer.trim(),
        cluster: q.cluster,
        clusterLexemes,
        prevMastery,
      };
    }
  }
  // 全词库自动语义重合容错：如考【v.】保护填 preserve，或同词性核心中文释义一致，判 🟡 通过而非判错
  if (norm && q.target && q.target.meaning_zh) {
    const splitZh = (s) =>
      String(s || '')
        .split(/[；;，,、/（）()\[\]【】\s]+/)
        .map((t) => t.trim().replace(/[的地理了]$/, ''))
        .filter((t) => t.length >= 2);
    const targetTokens = new Set(splitZh(q.target.meaning_zh));
    if (targetTokens.size > 0) {
      const matched = dataset.lexemes.find((l) => {
        if (l.word.toLowerCase() !== norm) return false;
        if (q.posConstraint && l.pos !== q.posConstraint) return false;
        const lTokens = splitZh(l.meaning_zh);
        return lTokens.some((t) => targetTokens.has(t));
      });
      if (matched) {
        return {
          status: 'suboptimal',
          headline: '算对但次优（已通过）',
          detailMessage: `你填写的「${matched.word} (${matched.pos} ${matched.meaning_zh})」与本题目标词「${q.target.word} (${q.target.pos} ${q.target.meaning_zh})」词义相近，已判定通过！`,
          bestAnswerDisplay: q.correctDisplayText,
          userAnswerDisplay: typedAnswer.trim(),
          cluster: q.cluster,
          clusterLexemes,
          prevMastery,
        };
      }
    }
  }
  let diag = '词汇不匹配';
  let detail = q.explanationZh;
  const wrongPos = clusterLexemes.find(
    (l) => l.word.toLowerCase() === norm && q.posConstraint && l.pos !== q.posConstraint
  );
  const pluralMis = dataset.lexemes.find(
    (l) =>
      l.word.toLowerCase() === norm &&
      l.base_word.toLowerCase() === (q.target.base_word || '').toLowerCase() &&
      l.word.toLowerCase() !== (q.target.word || '').toLowerCase()
  );
  const minDist = best.length ? Math.min(...best.map((b) => levenshtein(norm, b))) : 99;
  if (!norm) diag = '未填写答案';
  else if (wrongPos) {
    diag = '词性不符';
    detail = `你填写的「${wrongPos.word}」是 ${wrongPos.pos}（${wrongPos.meaning_zh}），而本题限定 ${q.posConstraint}。${q.explanationZh}`;
  } else if (pluralMis) {
    diag = '单复数/词形混淆';
    detail = `「${pluralMis.word}」意为「${pluralMis.meaning_zh}」，本题考的是「${q.target.word}」。${q.explanationZh}`;
  } else if (minDist <= 2 && norm.length >= 3) {
    diag = '拼写错误';
    detail = `拼写非常接近！正确拼写为「${q.correctDisplayText}」。${q.explanationZh}`;
  }
  return {
    status: 'wrong',
    headline: '回答有误',
    detailMessage: detail,
    errorDiagnosis: diag,
    bestAnswerDisplay: q.correctDisplayText,
    userAnswerDisplay: typedAnswer.trim() || '（未作答）',
    cluster: q.cluster,
    clusterLexemes,
    prevMastery,
  };
}
