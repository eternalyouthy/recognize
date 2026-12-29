# RECGZ — for AI agents (Codex, Cursor, Gemini and others)

Read these before changing anything:

1. [CLAUDE.md](CLAUDE.md) — the hard rules; they apply to every agent, not only to Claude.
2. [CONTRIBUTING.md](CONTRIBUTING.md) — setting up on a new computer, how films and their voices are made, how to send changes (in Russian).
3. [README (for AI).md](README%20(for%20AI).md) — architecture, data model, content rules. Read the section you are about to work on.
4. [.claude/skills/content-authoring/SKILL.md](.claude/skills/content-authoring/SKILL.md) — before writing words, grammar or translations.

Run the site: `node tools/serve.cjs` → http://localhost:8765. Test after every change: `node tests/audit-regression.test.cjs`.
