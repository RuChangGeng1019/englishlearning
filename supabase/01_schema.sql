-- ============================================================================
-- LexiContext · 语境词辨 — Supabase PostgreSQL Schema & RLS Policies
-- 可直接全选复制到 Supabase Dashboard -> SQL Editor 一键执行
-- ============================================================================

-- 1. 近义词簇 / 语义概念表 (concept_clusters)
-- 将“同一核心语义”或“高频易混陷阱组”聚合在一起，支持多选题自动触发与三级判题反馈
create table if not exists public.concept_clusters (
  id text primary key,
  name_zh text not null,                 -- 核心中文概念，例如："影响"、"测试/考试"、"单复数变义：good/goods"
  category text not null default 'synonym'
    check (category in ('synonym', 'pos_homograph', 'plural_shift', 'ly_trap', 'confusable')),
  summary_zh text not null,              -- 一句话总结本簇的核心区分逻辑
  comparison_notes jsonb not null default '[]'::jsonb,
  -- comparison_notes 格式: [{"word": "affect", "pos": "v.", "nuance": "侧重对人/物产生直接影响（及物动词）"}]
  tags text[] not null default '{}',     -- 例如: ['gaokao3500', 'daily', 'high_freq']
  created_at timestamptz not null default now()
);

-- 2. 词项表 (lexemes) — 以「词形 + 词性」为最小独立记忆单元
create table if not exists public.lexemes (
  id text primary key,                   -- 例如: "water__v", "water__n", "goods__n", "friendly__adj"
  word text not null,                    -- 单词拼写（保留单复数形态，如 goods, customs, papers）
  base_word text not null,               -- 词元/原型（如 good, custom, paper），用于快速查找同词多性或单复数配对
  pos text not null                      -- 词性标签: n. / v. / adj. / adv. / prep. / conj.
    check (pos in ('n.', 'v.', 'adj.', 'adv.', 'prep.', 'conj.')),
  phonetic text default '',              -- 音标，如 /ˈwɔːtə(r)/
  meaning_zh text not null,              -- 该词性下的精准中文释义（主释义）
  alt_meanings_zh text[] not null default '{}', -- 其他可接受的中文近义表述
  cluster_id text references public.concept_clusters(id) on delete set null,
  trap_type text not null default 'none'
    check (trap_type in ('none', 'pos_bound', 'plural_shift', 'ly_adj', 'ly_adv_shift', 'synonym_nuance')),
  trap_note_zh text default '',          -- 陷阱/易错点解析（答错时重点高亮提示）
  nuance_zh text default '',             -- 在所属近义词簇中的语义偏向与适用语境
  difficulty_tier smallint not null default 1 check (difficulty_tier between 1 and 4),
  tags text[] not null default '{}',     -- 如 ['gaokao3500', 'daily', 'extension']
  created_at timestamptz not null default now()
);

-- 3. 语境例句表 (examples) — 支撑「句内语境判定」与「语境精准填空」动态出题
create table if not exists public.examples (
  id text primary key,
  lexeme_id text not null references public.lexemes(id) on delete cascade,
  cluster_id text references public.concept_clusters(id) on delete set null,
  sentence_en text not null,             -- 完整英文例句，目标词用 {{target}} 或原词标注；填空时按 target_surface 挖空
  target_surface text not null,          -- 目标词在例句中的实际形态（如 watered / affects / goods / exam）
  sentence_zh text not null,             -- 完整中文译文，高亮词用 【...】 包裹，例如：小明完成了【小测试/训练】
  prompt_zh_highlight text not null,     -- 填空题高亮的中文核心提示，例如："小测试/训练"
  acceptable_lexeme_ids text[] not null default '{}',
  -- 算对但次优（🟡）的可接受词项 ID 列表，例如填 test 时 exam 可能次优，或反之
  suboptimal_explanations jsonb not null default '{}'::jsonb,
  -- 针对每个次优词的解释，例如: {"exam__n": "exam 偏指正式大型考试，此处语境为随堂小测试，用 test 更地道"}
  explanation_zh text not null,          -- 例句语法结构/语境判定解析
  difficulty_tier smallint not null default 2 check (difficulty_tier between 1 and 4),
  created_at timestamptz not null default now()
);

-- 4. 用户词项学习进度表 (user_progress) — SRS 核心状态
create table if not exists public.user_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  lexeme_id text not null references public.lexemes(id) on delete cascade,
  mastery smallint not null default 0 check (mastery between 0 and 5),
  -- 0=未掌握/重学, 1~4=复习阶段, 5=已掌握归档
  archived boolean not null default false,
  correct_count integer not null default 0,
  suboptimal_count integer not null default 0,
  wrong_count integer not null default 0,
  consecutive_correct integer not null default 0,
  last_question_type text default '',    -- 上次考过的题型，用于复仇队列优先切换题型
  last_reviewed_at timestamptz,
  next_review_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (user_id, lexeme_id)
);

-- 5. 用户自适应状态表 (user_state) — CAT 水位与短期复仇队列
create table if not exists public.user_state (
  user_id uuid primary key references auth.users(id) on delete cascade,
  difficulty_level numeric(3, 2) not null default 1.50 check (difficulty_level between 1.00 and 4.00),
  streak_correct integer not null default 0,
  streak_wrong integer not null default 0,
  total_answered integer not null default 0,
  total_correct integer not null default 0,
  total_suboptimal integer not null default 0,
  revenge_queue jsonb not null default '[]'::jsonb,
  -- revenge_queue 格式: [{"lexemeId": "water__v", "dueAfter": 3, "avoidType": "en_to_zh_single", "reason": "pos_bound"}]
  updated_at timestamptz not null default now()
);

-- ============================================================================
-- 索引优化
-- ============================================================================
create index if not exists idx_lexemes_word on public.lexemes(word);
create index if not exists idx_lexemes_base_word on public.lexemes(base_word);
create index if not exists idx_lexemes_cluster_id on public.lexemes(cluster_id);
create index if not exists idx_lexemes_trap_type on public.lexemes(trap_type);
create index if not exists idx_examples_lexeme_id on public.examples(lexeme_id);
create index if not exists idx_examples_cluster_id on public.examples(cluster_id);
create index if not exists idx_user_progress_due on public.user_progress(user_id, archived, next_review_at);

-- ============================================================================
-- 自动维护 updated_at 触发器
-- ============================================================================
create or replace function public.handle_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_user_progress_updated_at on public.user_progress;
create trigger trg_user_progress_updated_at
  before update on public.user_progress
  for each row execute function public.handle_updated_at();

drop trigger if exists trg_user_state_updated_at on public.user_state;
create trigger trg_user_state_updated_at
  before update on public.user_state
  for each row execute function public.handle_updated_at();

-- ============================================================================
-- RLS（行级安全策略）
-- ============================================================================
alter table public.concept_clusters enable row level security;
alter table public.lexemes enable row level security;
alter table public.examples enable row level security;
alter table public.user_progress enable row level security;
alter table public.user_state enable row level security;

-- 公共词库三张表：所有已登录与匿名用户只读（写入仅限 Service Role / SQL Editor）
drop policy if exists "Public read concept_clusters" on public.concept_clusters;
create policy "Public read concept_clusters"
  on public.concept_clusters for select
  using (true);

drop policy if exists "Public read lexemes" on public.lexemes;
create policy "Public read lexemes"
  on public.lexemes for select
  using (true);

drop policy if exists "Public read examples" on public.examples;
create policy "Public read examples"
  on public.examples for select
  using (true);

-- 用户学习进度：仅本人可查、增、改、删
drop policy if exists "Users manage own progress" on public.user_progress;
create policy "Users manage own progress"
  on public.user_progress for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- 用户全局状态：仅本人可查、增、改、删
drop policy if exists "Users manage own state" on public.user_state;
create policy "Users manage own state"
  on public.user_state for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
