---
name: release
description: Bump the Service Worker VERSION, run the regression tests and commit with the "(SW vNNN)" suffix; with "deploy" also push and publish the site via deploy.cmd.
disable-model-invocation: true
argument-hint: "[deploy] [commit message]"
---

# Release (SW bump + tests + commit [+ deploy])

Arguments: `$ARGUMENTS` — optional word `deploy`, optional commit message text.

1. **Check what changed.** `git status --short`. If nothing changed and the argument is not `deploy`, say so and stop.
2. **Bump the SW.** Read the current `VERSION` line in `sw.js` (`CACHE_PREFIX + 'NNN'`) — never assume the number,
   parallel sessions bump it too. If the working tree diff already bumps it, keep that number; otherwise set NNN+1.
3. **Run tests.** `node tests/audit-regression.test.cjs`. If it fails, stop and report the failing output — do not commit.
4. **Commit.** Stage the changed files by name (never `.env`, `deploy.ps1`, `deploy.cmd`, `!WORTS/`).
   Message: the given text, or a short summary of the diff in English, ending with ` (SW vNNN)`.
   Follow the repo's commit attribution rules.
5. **Deploy (only if `deploy` was given; works only on the owner's computer, where `deploy.cmd` exists — elsewhere stop after the push).**
   - `git push`
   - Run `deploy.cmd` with a message: `cmd //c deploy.cmd -Message "<commit subject>"` from the repo root
     (it mirrors this folder into `public/recognize` of the website repo, commits and pushes there).
   - Report what was copied/pushed.
6. **Tell the user** the new SW version and to press **Ctrl+F5** on the site.
