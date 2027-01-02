# LexiContext（语境词辨）v2 模块化全量版

零外部构建依赖的原生 ES Modules 多文件结构，已整合全量高考 3500+ 词库、102 组辨析词簇、199 条语境例句与 129 道配套精选习题，直接推送到 GitHub 仓库根目录即可在 **GitHub Pages** 自动生效。

## 目录结构

```text
.
├── index.html               # 极简入口页面
├── README.md                # 项目说明
├── src/
│   ├── css/
│   │   └── style.css        # 极简白灰黑 + 雾霾蓝样式与点击反馈动效
│   ├── data/
│   │   ├── vocab.json       # 102 词簇 / 4,559 词项 / 199 例句 / 129 配套习题
│   │   └── synonyms.js      # 45 组地道近义词三级判题兜底映射表
│   └── js/
│       ├── config.js        # Supabase 配置 + SRS/CAT 可调参数
│       ├── supabase.js      # 原生轻量 Supabase Auth + REST 客户端
│       ├── engine.js        # SRS 调度、CAT 算法、动态出题、无痕跳过与配套题接入
│       ├── views.js         # 初始页、模式选择、纯净做题页、原地解析、分页词簇与统计
│       └── app.js           # 状态管理与交互事件绑定
└── supabase/
    ├── 01_schema.sql        # 建表与 RLS 权限策略
    └── 02_seed_v2.sql       # 云端全量 4,559 词项幂等导入 SQL
```

## 快速部署与云端同步

1. 将本文件夹内的所有文件（保持目录结构）推送到 GitHub 仓库根目录，GitHub Pages（`main` / `root`）免构建自动生效。
2. 如希望朋友打开链接即可直接注册登录，打开 `src/js/config.js`，把 `DEFAULT_SUPABASE_KEY = ''` 填入公开的 `sb_publishable_...`（**切勿填入** `sb_secret_...`）。
3. **云端进度同步提醒**：如需把新扩容的 4,559 个词项同步进 Supabase 的 `user_progress` 外键表，请在电脑端将 `supabase/02_seed_v2.sql` 导进 Supabase（若未导 SQL，网页仍可完整使用全量题库并自动降级为本地进度保存）。
