(() => {
  const STACKS = {
    nextjs: {
      label: 'Next.js 15 / React + TypeScript',
      testCmd: 'npm test',
      lintCmd: 'npm run lint && npm run build',
      globs: '**/*.{ts,tsx,js,jsx}',
      conventions: [
        'Use Next.js App Router (`app/`), Server Components by default, and add `"use client"` only at interactive leaves.',
        'Keep server-only secrets out of `NEXT_PUBLIC_*` variables and validate all Route Handler payloads with Zod.',
        'Co-locate component tests and avoid unnecessary `useEffect` chains for derived state.'
      ]
    },
    node: {
      label: 'Node.js / Express / Fastify API',
      testCmd: 'npm test',
      lintCmd: 'npm run lint',
      globs: '**/*.{ts,js,mjs}',
      conventions: [
        'Keep controllers thin; put business logic in pure service modules for unit testing.',
        'Validate every request body, query param, and header explicitly before touching persistence.',
        'Return structured error responses without leaking stack traces or internal tokens.'
      ]
    },
    python: {
      label: 'Python 3.12 / FastAPI + uv',
      testCmd: 'uv run pytest -q',
      lintCmd: 'uv run ruff check . && uv run mypy .',
      globs: '**/*.py',
      conventions: [
        'Use Pydantic v2 models for all request/response schemas and type annotations on every public function.',
        'Prefer `async def` only with non-blocking I/O libraries; keep blocking work off the event loop.',
        'Pin dependencies via `pyproject.toml` / `uv.lock`; avoid ad-hoc `pip install` mutations.'
      ]
    },
    go: {
      label: 'Go Microservice / Chi / Gin',
      testCmd: 'go test -race ./...',
      lintCmd: 'go vet ./... && golangci-lint run',
      globs: '**/*.go',
      conventions: [
        'Pass `context.Context` as the first parameter for every I/O boundary and wrap errors with `fmt.Errorf("...: %w", err)`.',
        'Keep packages small and cohesive; avoid global mutable state.',
        'Run `go test -race ./...` before concluding any concurrency or handler change.'
      ]
    },
    rust: {
      label: 'Rust / Axum / Cargo Workspace',
      testCmd: 'cargo test',
      lintCmd: 'cargo clippy --all-targets -- -D warnings',
      globs: '**/*.rs',
      conventions: [
        'Avoid `.unwrap()` and `.expect()` in production paths; propagate typed errors via `thiserror` or `anyhow`.',
        'Keep borrowing simple and avoid unnecessary `.clone()` in hot loops.',
        'Ensure `cargo clippy --all-targets -- -D warnings` passes cleanly.'
      ]
    },
    fullstack: {
      label: 'Full-Stack SaaS (Next.js + Postgres/Prisma)',
      testCmd: 'npm test',
      lintCmd: 'npx prisma validate && npm run build',
      globs: '**/*.{ts,tsx,prisma,sql}',
      conventions: [
        'Treat database migrations as append-only; never edit already-applied production migration files.',
        'Enforce tenant/user ownership checks (`where: { id, userId }`) on every read and write query.',
        'Use parameterized queries only; never concatenate raw user input into SQL.'
      ]
    },
    vanilla: {
      label: 'Zero-Dependency Vanilla JS / HTML / CSS',
      testCmd: 'node --test',
      lintCmd: 'node --check server.js',
      globs: '**/*.{js,html,css}',
      conventions: [
        'Keep zero runtime npm dependencies and prefer semantic HTML + CSS custom properties.',
        'Escape untrusted user strings with `textContent` rather than `innerHTML` to prevent XSS.',
        'Guard optional DOM selectors cleanly so standalone offline exports never throw null dereferences.'
      ]
    },
    mobile: {
      label: 'React Native / Expo Mobile App',
      testCmd: 'npm test',
      lintCmd: 'npx tsc --noEmit && npm run lint',
      globs: '**/*.{ts,tsx}',
      conventions: [
        'Store auth tokens in `expo-secure-store`, never in plain `AsyncStorage`.',
        'Test both iOS and Android safe-area insets and keyboard avoidance on forms.',
        'Memoize FlatList item renderers and avoid anonymous inline objects on heavy lists.'
      ]
    }
  };

  const GUARDRAILS = {
    minimal_diff: {
      title: 'Strict Minimal Diffs',
      rule: 'Touch ONLY files directly required for the requested task. Never reformat unrelated files, delete unrelated comments, or opportunistically refactor working modules.'
    },
    grounding: {
      title: 'Anti-Hallucination Grounding',
      rule: 'Read existing source files, config, and package manifests BEFORE proposing edits. Never invent library APIs, CLI flags, or environment variables without verifying them in the repo.'
    },
    tdd: {
      title: 'Verification Gate',
      rule: 'Every behavior change must be verified by running the test suite and lint/build commands. Report exact command outputs; never claim a fix works without running verification.'
    },
    security: {
      title: 'Zero-Secrets & Security Hygiene',
      rule: 'Never hardcode API keys, tokens, or credentials. Never commit `.env*` files. Sanitize user input, enforce authz checks server-side, and use parameterized database queries.'
    },
    strict_types: {
      title: 'Strict Typing & Explicit Errors',
      rule: 'Avoid `any` or untyped catch-alls. Handle failure states explicitly with actionable error messages and clean HTTP/CLI exit codes.'
    },
    commits: {
      title: 'Small PRs & Conventional Commits',
      rule: 'Keep changes focused on one logical goal per PR. Use Conventional Commits (`feat:`, `fix:`, `test:`, `docs:`) and summarize breaking changes clearly.'
    },
    perf: {
      title: 'Zero Bloat & Bundle Discipline',
      rule: 'Do not add heavy third-party packages when standard platform APIs suffice. Keep startup latency and client bundle sizes lean.'
    },
    ja_docs: {
      title: 'Japanese Communication & Review Mode',
      rule: 'Respond, explain design decisions, and write PR summaries in clear, natural Japanese (日本語) while keeping code identifiers in clean English.'
    }
  };

  const I18N = {
    en: {
      brandSub: 'Single Source of Truth for AI Coding Agents',
      navPro: 'Pro Pack · $6.99 Launch (Code: LAUNCH7)',
      heroPill: 'Zero Signup · 100% Browser-Local Generation · Claude Code / Cursor / Codex / Windsurf',
      heroTitle: 'Write Your AI Coding Rules Once.<br/>Ship Synced Configs to Every IDE.',
      heroDesc: 'Generate clean <code>CLAUDE.md</code>, <code>AGENTS.md</code>, <code>.cursor/rules/project.mdc</code>, and <code>.windsurfrules</code> with verification commands, minimal-diff, and security guardrails in 10 seconds.',
      heroTry: 'Try Free Generator ↓',
      heroDiff: 'Free vs. Pro CLI',
      heroFreeKit: '🎁 Free Starter Kit ($0+)',
      cfgHeading: '1. Stack & Guardrails',
      lblProject: 'Project / Repo Name',
      lblStack: 'Tech Stack Preset',
      lblTestCmd: 'Test Command',
      lblLintCmd: 'Lint / Build Check',
      lblArch: 'Key Architecture Constraints (optional)',
      lblGuardrails: 'Production Safety Guardrails',
      gMinimal: 'Strict Minimal Diffs (no unrequested refactors)',
      gGround: 'Anti-Hallucination (read files & docs first)',
      gTdd: 'Verification Gate (run tests before marking done)',
      gSec: 'Zero-Secrets & OWASP Input Validation',
      gTypes: 'Strict Typing & Explicit Error Handling',
      gCommits: 'Small PRs & Conventional Commits',
      gPerf: 'Zero Bloat & Bundle Budget Discipline',
      gJa: 'Japanese Explanations / 日本語レビュー出力モード',
      btnInstallSh: '⬇ Download 1-Command Installer (setup-agent-rules.sh)',
      shHint: 'Creates CLAUDE.md, AGENTS.md, .cursor/rules/project.mdc & .windsurfrules in one run.',
      btnCopy: 'Copy',
      btnDownload: 'Download',
      cmpTitle: 'Free Web Generator vs. AgentRules Pro — Built for Maintaining Real Repos',
      cmpSub: 'The free generator helps you bootstrap a new repo once. AgentRules Pro is built for <strong>safely maintaining existing repos</strong> without breaking custom team rules: preview diffs before writing, preserve custom local blocks, auto-backup before overwriting, and roll back in 1 command.',
      cmpColStep: 'Workflow Step',
      cmpColFree: 'Free Web Studio (This Page)',
      cmpColPro: 'AgentRules Pro ($12.99 · $6.99 Launch)',
      cmpR1k: 'Preview Before Overwriting',
      cmpR1f: 'Manual copy-paste per file',
      cmpR1p: '<code>node sync-agent-rules.mjs --diff</code> shows exact line-by-line diff across all 5 IDEs (dry-run)',
      cmpR2k: 'Keep Custom Repo Rules',
      cmpR2f: 'Manual merge',
      cmpR2p: 'Auto-preserves <code>&lt;!-- agentrules:custom:start/end --&gt;</code> blocks inside existing IDE files',
      cmpR3k: 'Auto-Backup & 1-Cmd Rollback',
      cmpR3f: 'Not included',
      cmpR3p: 'Auto-snapshots into <code>.agentrules-backup/</code> before edits + <code>--restore</code> instant rollback',
      cmpR4k: 'CI Drift Detection',
      cmpR4f: 'Not included',
      cmpR4p: '<code>--check</code> exits 1 in CI if any of the 5 IDE files drift out of sync (incl. GitHub Copilot)',
      cmpR5k: 'Stack Packs & Slash Commands',
      cmpR5f: '8 starter presets',
      cmpR5p: '12 production stack packs + 24 <code>.claude/commands/*.md</code> + EN/JA guides + unit tests',
      proBadge: '7-DAY LAUNCH OFFER (DEC 27 – JAN 3) · FIRST 10 BUYERS · CODE: LAUNCH7',
      proTitle: 'Keep Every Repo & AI IDE in Sync Without Copy-Paste Drift',
      proDesc: 'Skip maintaining four conflicting rule files by hand. Get the complete production toolkit engineered for Claude Code, Cursor, Codex, Windsurf, and GitHub Copilot:',
      proItem1: '✅ <strong>12 Full-Stack Production Rule Packs</strong> (Next.js 15, FastAPI, Go, Rust, Prisma/SQL, Terraform, Chrome Ext, Monorepo & more)',
      proItem2: '✅ <strong>24 Ready-to-Use Slash Commands</strong> (<code>/review-pr</code>, <code>/security-audit</code>, <code>/write-tests</code>, <code>/fix-ci</code>, <code>/migration-guard</code>, <code>/release-check</code>)',
      proItem3: '✅ <strong>Zero-Dep CLI (<code>sync-agent-rules.mjs</code>)</strong> — syncs 5 IDEs from 1 master file + <code>--check</code> flag for CI drift detection',
      proItem4: '✅ <strong>English + Japanese Templates Included</strong> + Offline Single-File Studio HTML + Commercial Team License',
      priceNote: '7-day launch (first 10 buyers)',
      proCta: 'Get AgentRules Pro ($6.99 Launch) →',
      freeCta: '🎁 Grab Free Dev Starter Kit ($0+)',
      bundleCta: '💎 Or All 3 Pro Kits ($39.99)',
      guarantee: 'Code <code>LAUNCH7</code> valid Dec 27 – Jan 3 (first 10 real buyers) · Regular $12.99 · Instant ZIP download',
      moreHeading: 'Complete 2027 AI Developer Toolkit'
    },
    ja: {
      brandSub: 'AIコーディングエージェント用ルール一元生成ツール',
      navPro: 'Pro版 初回 $6.99 (コード: LAUNCH7)',
      heroPill: '登録不要・ブラウザ完結生成 · Claude Code / Cursor / Codex / Windsurf 対応',
      heroTitle: 'AIコーディング規則を1回設定。<br/>全IDE向け設定ファイルを10秒で同期生成。',
      heroDesc: '<code>CLAUDE.md</code>・<code>AGENTS.md</code>・<code>.cursor/rules/project.mdc</code>・<code>.windsurfrules</code> を検証コマンド・最小差分・シークレット対策付きで一括生成します。',
      heroTry: '無料ジェネレーターを使う ↓',
      heroDiff: '無料版 vs Pro CLI の違い',
      heroFreeKit: '🎁 無料スターターキット ($0+)',
      cfgHeading: '1. 技術スタック＆安全ガードレール',
      lblProject: 'プロジェクト / リポジトリ名',
      lblStack: '技術スタックプリセット',
      lblTestCmd: 'テスト実行コマンド',
      lblLintCmd: 'Lint / ビルド検証コマンド',
      lblArch: 'アーキテクチャ固有ルール（任意）',
      lblGuardrails: '本番安全ガードレール',
      gMinimal: '最小差分ルール（無関係なリファクタリング禁止）',
      gGround: 'ハルシネーション防止（編集前のファイル確認必須）',
      gTdd: '検証ゲート（テスト・ビルド通過まで完了報告禁止）',
      gSec: '機密情報ゼロ＆OWASP入力検証ガード',
      gTypes: '厳格な型定義と明示的なエラーハンドリング',
      gCommits: '小規模PR＆Conventional Commits規約',
      gPerf: '依存肥大化防止＆バンドルサイズ規律',
      gJa: '日本語レビュー・日本語解説モード（推奨）',
      btnInstallSh: '⬇ 1コマンド導入スクリプト保存 (setup-agent-rules.sh)',
      shHint: '実行するだけで4種類の設定ファイルをリポジトリへ自動配置します。',
      btnCopy: 'コピー',
      btnDownload: '保存',
      cmpTitle: '無料Web版 vs AgentRules Pro — 既存リポジトリを壊さず継続運用するための違い',
      cmpSub: '無料版は「初回生成」向けです。AgentRules Proは<strong>既存リポジトリのカスタム設定を上書き破損せずに保守し続ける</strong>ためのゼロ依存CLI（事前 <code>--diff</code>・独自ブロック保護・自動バックアップ＆<code>--restore</code>・CI差分検知）を提供します。',
      cmpColStep: '実務ワークフロー',
      cmpColFree: '無料Web版（このページ）',
      cmpColPro: 'AgentRules Pro（通常 $12.99 · 初回 $6.99）',
      cmpR1k: '上書き前の差分プレビュー',
      cmpR1f: 'ファイルごとに手動コピー＆比較',
      cmpR1p: '<code>node sync-agent-rules.mjs --diff</code> で5つのIDE向け変更差分を書き込み前に行単位プレビュー',
      cmpR2k: '既存カスタムルールの保護',
      cmpR2f: '手動マージが必要',
      cmpR2p: '既存ファイル内の <code>&lt;!-- agentrules:custom:start/end --&gt;</code> 領域を同期時に自動保持',
      cmpR3k: '自動バックアップ＆1コマンド復旧',
      cmpR3f: 'なし',
      cmpR3p: '更新前に <code>.agentrules-backup/</code> へ自動退避 ＋ <code>--restore</code> で即時ロールバック',
      cmpR4k: 'CIでのルール逸脱検知',
      cmpR4f: 'なし',
      cmpR4p: '<code>--check</code> が5ツール（Copilot含む）の同期ズレを検知し、CIを非ゼロ終了でブロック',
      cmpR5k: 'スタック別ルール＆コマンド集',
      cmpR5f: '8種の基本プリセット',
      cmpR5p: '12種の本番スタック集 ＋ 24種の <code>.claude/commands/*.md</code> ＋ 日英ガイド ＋ 単体テスト付き',
      proBadge: '7日間初回割引 (12/27〜1/3) · 先着10名 · コード: LAUNCH7',
      proTitle: '複数IDEのルール差分・コピペ事故をCLIとCIで自動防止',
      proDesc: '個人開発からチーム開発まで即導入できる多IDEルール同期CLI＋本番パック一式：',
      proItem1: '✅ <strong>12種類の本番スタック別ルール集</strong>（Next.js 15 / FastAPI / Go / Rust / Prisma / Terraform / モノレポ等）',
      proItem2: '✅ <strong>24種類の実践スラッシュコマンド集</strong>（<code>/review-pr</code>・<code>/security-audit</code>・<code>/write-tests</code>・<code>/fix-ci</code> 等）',
      proItem3: '✅ <strong>ゼロ依存同期CLI（<code>sync-agent-rules.mjs</code>）</strong>— 単一マスターから5ツール一括同期＋<code>--diff</code> / バックアップ / <code>--restore</code> / CI <code>--check</code> 対応',
      proItem4: '✅ <strong>日本語＆英語テンプレート同梱</strong> ＋ オフライン単一HTML版 ＋ 商用利用OK（最大5名チーム）',
      priceNote: '7日間初回特価（先着10名）',
      proCta: 'AgentRules Pro を入手 ($6.99 初回) →',
      freeCta: '🎁 無料 開発者スターターキット ($0+)',
      bundleCta: '💎 3製品まとめパック ($39.99)',
      guarantee: 'コード <code>LAUNCH7</code> は 12/27〜1/3 先着10名限定（通常 $12.99）· 即時ZIPダウンロード',
      moreHeading: '2027 AI開発者ツール一式'
    },
    zh: {
      brandSub: 'AI 编程助手规则一键同步生成器',
      navPro: 'Pro 套件 · 首发 $6.99 (码: LAUNCH7)',
      heroPill: '免注册 · 浏览器本地生成 · 支持 Claude Code / Cursor / Codex / Windsurf',
      heroTitle: '配置一次 AI 编程规范，<br/>10 秒同步生成全 IDE 规则文件。',
      heroDesc: '一键生成 <code>CLAUDE.md</code>、<code>AGENTS.md</code>、<code>.cursor/rules/project.mdc</code> 与 <code>.windsurfrules</code>，内置测试命令、最小改动与安全护栏。',
      heroTry: '立即试用免费生成器 ↓',
      heroDiff: '免费版 vs Pro CLI 差异',
      heroFreeKit: '🎁 免费领 Starter Kit ($0+)',
      cfgHeading: '1. 技术栈与安全护栏',
      lblProject: '项目 / 仓库名称',
      lblStack: '技术栈预设',
      lblTestCmd: '测试命令',
      lblLintCmd: 'Lint / 构建校验命令',
      lblArch: '架构补充约束（可选）',
      lblGuardrails: '生产级安全护栏',
      gMinimal: '最小改动原则（禁止顺手重构无关文件）',
      gGround: '防幻觉约束（修改前先读源码与配置）',
      gTdd: '验证门禁（跑通测试与构建才算完成）',
      gSec: '零密钥硬编码与 OWASP 输入校验',
      gTypes: '严格类型约束与显式错误处理',
      gCommits: '小步 PR 与 Conventional Commits 规范',
      gPerf: '零冗余依赖与包体积控制',
      gJa: '日文评审与文档输出模式（日本团队/项目）',
      btnInstallSh: '⬇ 下载一键部署脚本 (setup-agent-rules.sh)',
      shHint: '在仓库根目录执行一次即可自动写入全部 4 份同步规则文件。',
      btnCopy: '复制',
      btnDownload: '下载',
      cmpTitle: '免费 Web 版 vs AgentRules Pro — 面向现有仓库安全维护的核心差异',
      cmpSub: '免费版解决“首次生成”；AgentRules Pro 专注<strong>安全维护已有仓库</strong>：写入前 <code>--diff</code> 预览、保留手工自定义区块、自动备份与 <code>--restore</code> 一键回滚、CI 漂移拦截。',
      cmpColStep: '工程环节',
      cmpColFree: '免费 Web 版（本页）',
      cmpColPro: 'AgentRules Pro（原价 $12.99 · 首发 $6.99）',
      cmpR1k: '覆盖前逐行差异预览',
      cmpR1f: '逐个文件手动复制比对',
      cmpR1p: '<code>node sync-agent-rules.mjs --diff</code> 写入前干跑预览全部 5 个 IDE 目标差异',
      cmpR2k: '保留现有自定义规则',
      cmpR2f: '需手工合并',
      cmpR2p: '同步时自动完整保留 <code>&lt;!-- agentrules:custom:start/end --&gt;</code> 自定义区块',
      cmpR3k: '自动备份与一键回滚',
      cmpR3f: '不含',
      cmpR3p: '修改前自动快照至 <code>.agentrules-backup/</code>，支持 <code>--restore</code> 一键恢复',
      cmpR4k: 'CI 规则漂移门禁',
      cmpR4f: '不含',
      cmpR4p: '<code>--check</code> 在 GitHub Actions 中检测 5 大工具规则漂移并拦截 PR',
      cmpR5k: '技术栈模板与 Slash 命令',
      cmpR5f: '8 套基础预设',
      cmpR5p: '12 套生产栈规则 + 24 个 <code>.claude/commands/*.md</code> + 英日文档 + 单元测试',
      proBadge: '7 天首发优惠 (12/27–1/3) · 首批限 10 名 · 码: LAUNCH7',
      proTitle: '用零依赖 CLI + CI 防漂移，告别多 IDE 规则手动复制',
      proDesc: '单源文件同步 5 大 AI 编程工具，附 12 套生产技术栈规则与 24 个 Slash 命令：',
      proItem1: '✅ <strong>12 套主流技术栈生产规则</strong>（Next.js 15 / FastAPI / Go / Rust / Prisma / Terraform / Monorepo 等）',
      proItem2: '✅ <strong>24 个高频安全 Slash 命令</strong>（<code>/review-pr</code>、<code>/security-audit</code>、<code>/write-tests</code>、<code>/fix-ci</code> 等）',
      proItem3: '✅ <strong>零依赖自动同步 CLI（<code>sync-agent-rules.mjs</code>）</strong>— 单源文件同步 5 大工具，支持 <code>--diff</code> / 备份 / <code>--restore</code> / CI <code>--check</code>',
      proItem4: '✅ <strong>含英/日双语模板</strong> + 单文件离线版 Studio + 商业项目授权',
      priceNote: '7 天首发优惠（限前 10 名）',
      proCta: '获取 AgentRules Pro ($6.99 首发) →',
      freeCta: '🎁 免费领程序员 Starter Kit ($0+)',
      bundleCta: '💎 三合一开发者全家桶 ($39.99)',
      guarantee: '码 <code>LAUNCH7</code> 有效期 12/27–1/3（限首批 10 名真实客户）· 原价 $12.99 · 即时下载 ZIP',
      moreHeading: '2027 AI 开发者完整工具套件'
    }
  };

  let activeTab = 'claude';
  let currentLang = 'en';

  const els = {
    projectName: document.getElementById('project-name'),
    stackSelect: document.getElementById('stack-select'),
    testCmd: document.getElementById('test-cmd'),
    lintCmd: document.getElementById('lint-cmd'),
    archNotes: document.getElementById('arch-notes'),
    guardrailList: document.getElementById('guardrail-list'),
    ruleCountBadge: document.getElementById('rule-count-badge'),
    codeOutput: document.getElementById('code-output'),
    activeFilename: document.getElementById('active-filename'),
    activeStats: document.getElementById('active-stats'),
    toast: document.getElementById('toast')
  };

  function getState() {
    const stackKey = els.stackSelect.value;
    const stack = STACKS[stackKey] || STACKS.nextjs;
    const checked = Array.from(els.guardrailList.querySelectorAll('input:checked')).map((el) => el.value);
    return {
      project: (els.projectName.value || 'my-app').trim(),
      stackKey,
      stack,
      testCmd: (els.testCmd.value || stack.testCmd).trim(),
      lintCmd: (els.lintCmd.value || stack.lintCmd).trim(),
      archNotes: (els.archNotes.value || '').trim(),
      guardrails: checked
    };
  }

  function buildBody(state) {
    const lines = [];
    lines.push(`# ${state.project} — AI Coding Agent Instructions`);
    lines.push('');
    lines.push(`> Generated by AgentRules Studio 2027 · Stack: ${state.stack.label}`);
    lines.push('');
    lines.push('## 1. Verification Commands (Run Before Finishing)');
    lines.push('```bash');
    lines.push(`# Tests\n${state.testCmd}`);
    lines.push(`# Lint / Build\n${state.lintCmd}`);
    lines.push('```');
    lines.push('');
    lines.push('## 2. Stack Conventions');
    state.stack.conventions.forEach((c) => lines.push(`- ${c}`));
    if (state.archNotes) {
      lines.push(`- **Project Architecture Constraint**: ${state.archNotes}`);
    }
    lines.push('');
    lines.push('## 3. Non-Negotiable Production Guardrails');
    if (state.guardrails.length === 0) {
      lines.push('- Follow clean, minimal, well-tested engineering practices.');
    } else {
      state.guardrails.forEach((k) => {
        const g = GUARDRAILS[k];
        if (g) lines.push(`- **${g.title}**: ${g.rule}`);
      });
    }
    lines.push('');
    lines.push('## 4. Definition of Done');
    lines.push('1. All requested changes are implemented with minimal diff footprint.');
    lines.push(`2. \`${state.testCmd}\` and \`${state.lintCmd}\` pass without new warnings.`);
    lines.push('3. No secrets, temporary debug logs, or untracked scratch files remain.');
    return lines.join('\n') + '\n';
  }

  function generateFiles(state) {
    const body = buildBody(state);
    const claude = body;
    const agents = body.replace('# ' + state.project + ' — AI Coding Agent Instructions', '# AGENTS.md — ' + state.project);
    const cursor = [
      '---',
      `description: "Core engineering & safety rules for ${state.project} (${state.stack.label})"`,
      `globs: "${state.stack.globs}"`,
      'alwaysApply: true',
      '---',
      '',
      body
    ].join('\n');
    const windsurf = `# Windsurf Rules — ${state.project}\n\n` + body;
    const cli = `#!/usr/bin/env node
/**
 * sync-rules.mjs — Preview Snippet (Full multi-file CLI + CI --check in AgentRules 2027 Pro Pack)
 * Get the full 12-stack pack + 24 slash commands + CI drift checker:
 * https://singguge.gumroad.com/l/agent-rules-2027-pro
 */
import fs from 'node:fs';
import path from 'node:path';

const MASTER = 'CLAUDE.md';
const source = fs.readFileSync(MASTER, 'utf8');

// Sync CLAUDE.md -> AGENTS.md, .cursor/rules/project.mdc, .windsurfrules
fs.writeFileSync('AGENTS.md', source, 'utf8');
fs.mkdirSync(path.join('.cursor', 'rules'), { recursive: true });
fs.writeFileSync(
  path.join('.cursor', 'rules', 'project.mdc'),
  \`---\\ndescription: "${state.project} core rules"\\nglobs: "${state.stack.globs}"\\nalwaysApply: true\\n---\\n\\n\${source}\`,
  'utf8'
);
fs.writeFileSync('.windsurfrules', source, 'utf8');
console.log('Synced rules across Claude Code, Codex, Cursor, and Windsurf!');
`;

    return {
      claude: { filename: 'CLAUDE.md', content: claude },
      agents: { filename: 'AGENTS.md', content: agents },
      cursor: { filename: 'project.mdc', display: '.cursor/rules/project.mdc', content: cursor },
      windsurf: { filename: '.windsurfrules', content: windsurf },
      cli: { filename: 'sync-rules.mjs', content: cli }
    };
  }

  function render() {
    const state = getState();
    els.ruleCountBadge.textContent = `${state.guardrails.length} active`;
    const files = generateFiles(state);
    const active = files[activeTab] || files.claude;
    els.activeFilename.textContent = active.display || active.filename;
    els.codeOutput.textContent = active.content;
    const lines = active.content.split('\n').length;
    const estTokens = Math.ceil(active.content.length / 4);
    els.activeStats.textContent = `${lines} lines · ~${estTokens} tokens`;
  }

  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => els.toast.classList.remove('show'), 2200);
  }

  function downloadText(filename, content) {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function applyLang(lang) {
    currentLang = I18N[lang] ? lang : 'en';
    const dict = I18N[currentLang];
    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const key = node.getAttribute('data-i18n');
      if (dict[key]) node.innerHTML = dict[key];
    });
    document.querySelectorAll('.lang-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.lang === currentLang);
    });
  }

  // Stack preset change auto-fills commands
  els.stackSelect.addEventListener('change', () => {
    const s = STACKS[els.stackSelect.value];
    if (s) {
      els.testCmd.value = s.testCmd;
      els.lintCmd.value = s.lintCmd;
    }
    render();
  });

  [els.projectName, els.testCmd, els.lintCmd, els.archNotes].forEach((el) => {
    el.addEventListener('input', render);
  });
  els.guardrailList.addEventListener('change', render);

  document.querySelectorAll('.tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      activeTab = tab.dataset.target;
      document.querySelectorAll('.tab').forEach((t) => t.classList.toggle('active', t === tab));
      render();
    });
  });

  document.getElementById('btn-copy').addEventListener('click', async () => {
    const files = generateFiles(getState());
    const active = files[activeTab];
    await navigator.clipboard.writeText(active.content);
    showToast(`Copied ${active.display || active.filename}`);
  });

  document.getElementById('btn-download').addEventListener('click', () => {
    const files = generateFiles(getState());
    const active = files[activeTab];
    downloadText(active.filename, active.content);
    showToast(`Downloaded ${active.filename}`);
  });

  document.getElementById('btn-download-sh').addEventListener('click', () => {
    const files = generateFiles(getState());
    const sh = `#!/usr/bin/env bash
# Generated by AgentRules Studio 2027 — Multi-IDE AI Coding Rules Installer
# Upgrade to 12 full stacks + 24 slash commands + CI sync CLI: https://singguge.gumroad.com/l/agent-rules-2027-pro
set -euo pipefail

mkdir -p .cursor/rules

cat <<'AGENTRULES_EOF' > CLAUDE.md
${files.claude.content}AGENTRULES_EOF

cat <<'AGENTRULES_EOF' > AGENTS.md
${files.agents.content}AGENTRULES_EOF

cat <<'AGENTRULES_EOF' > .cursor/rules/project.mdc
${files.cursor.content}AGENTRULES_EOF

cat <<'AGENTRULES_EOF' > .windsurfrules
${files.windsurf.content}AGENTRULES_EOF

echo "✅ Installed CLAUDE.md, AGENTS.md, .cursor/rules/project.mdc, and .windsurfrules!"
`;
    downloadText('setup-agent-rules.sh', sh);
    showToast('Downloaded setup-agent-rules.sh');
  });

  document.querySelectorAll('.lang-btn').forEach((b) => {
    b.addEventListener('click', () => applyLang(b.dataset.lang));
  });

  document.getElementById('theme-toggle').addEventListener('click', () => {
    const root = document.documentElement;
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    document.getElementById('theme-toggle').textContent = next === 'dark' ? '☀️' : '🌙';
  });

  const qpLang = new URLSearchParams(window.location.search).get('lang');
  if (qpLang && I18N[qpLang]) {
    applyLang(qpLang);
  } else if (navigator.language && navigator.language.startsWith('ja')) {
    applyLang('ja');
  } else if (navigator.language && navigator.language.startsWith('zh')) {
    applyLang('zh');
  }

  // Cookieless anonymous visit/feature counter (generated rules stay 100% local)
  const SRC_TAG = (new URLSearchParams(window.location.search).get('utm_source') || new URLSearchParams(window.location.search).get('src') || 'direct').slice(0, 32);
  let coreActionTracked = false;
  function trackEvent(ev, detail = '') {
    try {
      const q = new URLSearchParams({ app: 'agentrules', ev, src: SRC_TAG, d: detail.slice(0, 32) });
      fetch(`/t?${q.toString()}`, { keepalive: true }).catch(() => {});
    } catch {}
  }

  ['btn-copy', 'btn-download', 'btn-download-sh'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('click', () => {
      if (!coreActionTracked) { coreActionTracked = true; trackEvent('core_action', id); }
    });
  });
  document.querySelectorAll('a[data-cta]').forEach((a) => {
    a.addEventListener('click', () => trackEvent('cta_click', a.dataset.cta || 'gumroad'));
  });

  render();
  trackEvent('page_view');
})();
