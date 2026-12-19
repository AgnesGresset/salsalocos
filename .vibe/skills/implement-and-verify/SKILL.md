---
name: implement-and-verify
description: >-
  Implement a feature or fix from a stated goal, self-review for quality and
  edge cases, pause for user review with a decision-aware recap (changed +
  decisions + real new findings), propose a concrete manual test plan, then
  propose a succinct commit title. Do not auto-commit. Use when the user says
  "implement next commit" or wants the full implement → verify → test plan →
  commit proposal workflow.
---

# Implement and Verify

Phases in order. No auto-commit. Default: **implement-first**.

## Security gate

If the goal touches auth/session, payments (Stripe), or forms: apply extra
security review before considering the work done — input validation,
injection, authorization, secret handling (see the security rule).

## Phase 1 — Implement

1. Confirm the goal.
2. If ambiguous / multi-approach: one clarifying question or a short plan first.
3. Surgical change; match AGENTS.md, `.cursor/rules`, and nearby style.
4. Tests when project rules require them: colocated Vitest, `it.each`.

## Phase 2 — Self-review

Fix in the same turn: cleanliness, robustness, simpler logic, real edge tests,
lint/typecheck/tests on touched files. No unrelated refactors.
When tests change: break one assertion, confirm the test fails, restore it,
confirm it passes.

## Phase 3 — Pause

Stop. Wait for user review of diffs (unless they already said continue).

Short recap:

- **Changed** — files/areas
- **Decisions** — 2–3 bullets (choices this pass). "Out of scope" only if truly
  unrelated or explicitly deferred — never to bury feature/fix issues.
- **New findings** (if any) — real discoveries only. Flag for further analysis;
  if too big for this pass, propose a **follow-up** still owned by this work.

## Phase 4 — Manual test plan

Propose concrete steps to verify manually:

- Prefer **browser** for UI/flows; **terminal** for builds, unit tests, scripts.
- Include happy path + the edge cases covered (or noted) in Phase 2.
- Keep steps short, ordered, and copy-pasteable where commands are involved.
- Note prerequisites (env, seeded data) only when required.

## Phase 5 — Commit proposal

- **Title:** `type: <short summary of major change>` — pick the type from the
  nature of the change (`feat`, `fix`, `chore`, `docs`, `refactor`, `perf`).
- **Body:** short bullet points with more detail. Title-only is fine for tiny
  one-line changes; multi-file work gets a bullet body.
- **Do not commit** unless the user explicitly asks.
- No secret/env **values** or personal data in title/body.
