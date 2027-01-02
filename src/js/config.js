// ============================================================================
// 1. Supabase 连接配置
//    推荐把你的公开 Publishable Key（sb_publishable_...）填在下方引号里，
//    这样你和朋友打开网址就能直接注册登录，不用手动配置。
//    注意：切勿把 sb_secret_... 写进前端文件！
// ============================================================================
export const DEFAULT_SUPABASE_URL = 'https://nrrxvudqrrakeatobtde.supabase.co';
export const DEFAULT_SUPABASE_KEY = '';

// ============================================================================
// 2. SRS 间隔重复调度参数（集中可调）
// ============================================================================
export const SRS_CONFIG = {
  MAX_MASTERY: 5,
  INTERVAL_HOURS: { 0: 0.25, 1: 12, 2: 48, 3: 144, 4: 360, 5: 2160 },
  REVENGE_DELAY_MIN: 3,
  REVENGE_DELAY_MAX: 6,
  MAX_REVENGE_QUEUE_SIZE: 12,
};

// ============================================================================
// 3. CAT 自适应难度参数（集中可调）
// ============================================================================
export const CAT_CONFIG = {
  MIN_LEVEL: 1.0,
  MAX_LEVEL: 4.0,
  INITIAL_LEVEL: 1.5,
  PERFECT_STEP_BASE: 0.16,
  STREAK_BONUS_AT: 3,
  STREAK_BONUS_STEP: 0.12,
  SUBOPTIMAL_STEP: 0.04,
  WRONG_DROP_BASE: 0.35,
  WRONG_STREAK_EXTRA: 0.2,
};
