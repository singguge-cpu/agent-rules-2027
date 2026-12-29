# 🧩 AgentRules Studio

**Keep `CLAUDE.md`, `AGENTS.md`, `.cursor/rules/project.mdc`, `.windsurfrules`, and GitHub Copilot instructions in sync across existing repositories—without overwriting your custom local rules.**

- **Live Free Web Studio**: https://agent-rules-2027-977732096673.us-east1.run.app
- **Free AI Coding Starter Kit (`$0+`)**: https://singguge.gumroad.com/l/claude-mcp-quickstart-2027
- **AgentRules Pro (`$12.99` regular · `$6.99` 7-day launch offer Dec 27 – Jan 3, first 10 buyers with code `LAUNCH7`)**: https://singguge.gumroad.com/l/agent-rules-2027-pro/LAUNCH7

---

## Real Recorded Workflow Demo (Web Studio → `--diff` → Backup & Sync → CI `--check` → `--restore`)

![AgentRules real workflow demo](./public/demo-agentrules.gif)

Full verbatim local CLI execution log (`--diff` → auto-backup + custom-block preservation → `--check` drift exit 1 → `--restore` rollback): **[docs/REPRO_MIGRATION_DEMO.md](./docs/REPRO_MIGRATION_DEMO.md)**.

---

## Why Free vs. Pro? (First-Time Setup vs. Ongoing Safe Maintenance)

The free Web Studio helps you **generate rules once**. **AgentRules Pro** helps you **safely maintain existing repos** without breaking hand-tuned rules:

| Maintenance Workflow | Free Web Studio (Open Source / Live URL) | AgentRules Pro (`$12.99` · `$6.99` Launch) |
| :--- | :--- | :--- |
| **Initial multi-IDE rules** | Generate & copy/download once | Same + 12 deep stack packs & 24 `.claude/commands/*.md` |
| **Dry-run diff preview** | Manual visual comparison | `node sync-agent-rules.mjs --diff` previews exact line diffs before touching disk |
| **Preserve custom repo rules** | Overwrites if you paste manually | Automatically preserves `<!-- agentrules:custom:start/end -->` blocks on every sync |
| **Pre-write backup & rollback** | Not included | Snapshots existing files to `.agentrules-backup/<timestamp>/`; undo anytime with `--restore` |
| **CI drift gate** | Not included | `node sync-agent-rules.mjs --check` exits `1` in GitHub Actions if any IDE rule file drifts |
| **Japanese & English workflows** | Browser EN/JA/ZH studio | EN + JA engineering rules (`CLAUDE.ja.md`, JP PR/code-review guidelines) + offline HTML |

---

## Honest Comparison: Native `AGENTS.md`, Git Symlinks, `rulesync`, and AgentRules

> **When you don't need AgentRules Pro:** If your whole team uses *only* a single AI coding tool with no Cursor `.mdc` frontmatter/globs and no tool-specific rule overrides, one plain `AGENTS.md` (or `CLAUDE.md`) is enough. Even in late Dec 2026, mixed-tool repos still hit real gaps where Claude Code ignores `AGENTS.md` in `--add-dir` (`#108279`), nested `@`-mentions (`#98796`), and `/code-review` (`#112116`), while Cursor requires `.cursor/rules/*.mdc` frontmatter.

| Approach | Windows-Safe (No Broken Git Symlinks) | Cursor `.mdc` YAML Frontmatter + Globs | Preserves Existing Per-File Custom Rules | Zero `npm` Dependencies | Automatic Backup & `--restore` | Visual Browser Generator + EN/JA Packs |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Plain `AGENTS.md` only** | ✅ | ❌ | N/A (single file) | ✅ | ❌ | ❌ |
| **Git symlinks (`CLAUDE.md -> AGENTS.md`)** | ⚠️ Breaks on Windows without Developer Mode | ❌ (identical content only) | ❌ | ✅ | ❌ | ❌ |
| **`rulesync` (Free Open-Source CLI)** | ✅ | ✅ | Via `.rulesync/` source tree | ❌ (npm package) | ❌ (relies on git) | ❌ |
| **AgentRules Pro (`$12.99` · `$6.99` Launch)** | ✅ | ✅ | ✅ (`<!-- agentrules:custom:start/end -->` blocks) | ✅ (single plain `.mjs` file) | ✅ (`.agentrules-backup/` + `--restore`) | ✅ (Web/Offline Studio + EN/JA rules) |

`rulesync` is a solid free open-source option if you already manage an npm-based config pipeline across many tools. **AgentRules Pro** is built for developers and small teams who want **one inspectable zero-dependency `.mjs` script**, safe non-destructive updates to existing repo files with automatic rollback, and ready-to-use EN/Japanese engineering guardrails.

---

## Run Locally (Zero Dependencies)

```bash
node server.js
# Open http://localhost:8080
```

## Companion Developer Tools (MAW Developer Tools)
- ⚡ **TokenGuard Studio** (Inspect AI coding session logs locally + reproducible HTTP 429 budget cap proxy): https://singguge-cpu.github.io/tokenguard-2027/
- 🛡️ **MCPShield Studio** (Local MCP & Claude Code static security auditor + inspectable rules): https://singguge-cpu.github.io/mcpshield-2027/
- 💎 **Complete AI Engineering Suite (All 3 Pro Kits — `$39.99`)**: https://singguge.gumroad.com/l/ai-engineering-suite-2027

## License
MIT (Web Studio).
