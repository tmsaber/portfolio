# Saber AI — Production Technical Audit Report

**Project:** Mohamed Saber TATA Portfolio & Saber AI 3D Assistant  
**Repository:** https://github.com/tmsaber/portfolio  
**Production URL (Baseline Audited):** https://mohamed-saber-tata.vercel.app (`dpl_C3Pudr878sCpHVEHLhY6Nh1HHqgc` @ commit `1cf4578`)  
**Local Branch / State:** Prepared locally on `main` (uncommitted, awaiting user approval to push & deploy)  
**Date:** 2026-12-29

---

## 1. Executive Summary

Saber AI pairs Mohamed Saber TATA's custom Blender GLB mascot (`cyber_hoodie_robot.glb`) rendered with Three.js (`0.170.0`) with a Node.js backend powered by `@google/genai` (`gemini-3.5-flash-lite`) grounded in `cv/cv_data.json` and project case-study documentation.

During the audit and remediation pass, we identified and fixed **security**, **performance**, **3D resource**, and **UX/accessibility** issues locally—while clearing the compromised API key from `.env` and withholding any Git push or Vercel deploy until you supply your rotated key and approve deployment.

### Category Scores (Local Post-Remediation State)

| Category | Score | Basis |
|---|---:|---|
| **Overall** | **88 / 100** | Security, performance, 3D GLB, & UX fixes verified locally; production deploy & key rotation pending |
| **Security** | **88 / 100** | Compromised key purged from `.env`; CSP + security headers, Origin checks, file blocks, timeouts, & optional Upstash Redis rate limiting implemented locally (`FAIL` on live prod until deployed) |
| **AI Intelligence** | **92 / 100** | Verified 10/10 multi-turn, EN/FR/AR, reset, concurrent, & unknown-data honesty tests on `gemini-3.5-flash-lite` (no static fallback) |
| **Frontend & UX** | **90 / 100** | Tested across 6 viewports (`360px`–`1920px`) + RTL Arabic; `<textarea>` `Shift+Enter`, focus restore, `dir="auto"` bubbles, mobile drawer z-index & 360px pose-bar fixed |
| **3D Robot** | **92 / 100** | Actual Blender `cyber_hoodie_robot.glb` preserved, Draco-compressed (`1.04 MB` → `339.68 KB`), `DRACOLoader` + `worker-src` CSP verified, full texture disposal & SVG error fallback added |
| **Performance** | **85 / 100** | Google Lighthouse improved from `41` → **`81`** Performance (`TBT`: `101,730 ms` → `380 ms`, `CLS`: `0`, `Accessibility`: `100`, `Best Practices`: `100`, `SEO`: `100`) |
| **Reliability** | **88 / 100** | `9/9` automated unit/integration/security tests pass; 25s server / 28s client timeouts; explicit error + Retry UI |

---

## 2. Architecture Overview

- **Frontend UI & Controls:** `index.html`, `styles.css`, `app.js`, `assistant-3d.css`, `assistant-3d.js`, `assistant-brain.js`
  - Lazy-loads `robot-3d.js` after initial page load (or immediately on interaction) so initial FCP/LCP remain unblocked.
  - Non-modal top-layer `<dialog popover="manual">` panel (`#ai-assistant-panel`) keeps the portfolio interactive behind it.
- **3D Engine (`robot-3d.js`):**
  - Uses Three.js `0.170.0` (`GLTFLoader`, `DRACOLoader`, `RoomEnvironment`) to render `cyber_hoodie_robot.glb` (`339.68 KB` Draco-compressed, preserving all 107 Blender nodes and 11 materials).
  - Strips `Studio_Cyclorama`, composites `hoodie_decals` RGBA texture onto the cyan-to-cobalt gradient, and animates head gaze, blinking, 5-bar chest EQ, mouth pulse, and arm poses (`wave`, `speaking`, `thinking`, `happy`, `scan`, `listening`).
- **Backend & Serverless (`lib/gemini-chat.js`, `portfolio-knowledge.js`, `server.js`, `api/chat.js`, `api/health.js`):**
  - Shared handler `processChatRequest()` loads verified facts from `cv/cv_data.json`, `app.js`, and `index.html`, calls `@google/genai` with a strict JSON `responseSchema`, validates `actions` against allowlists, and returns explicit HTTP errors on failure (no mock/static fallback).

---

## 3. Issues Discovered & Remediations

| # | Severity | Original Problem | Fix Implemented | Files Changed | Test & Result | Remaining Limitation |
|---|---|---|---|---|---|---|
| 1 | **CRITICAL** | Previously shared Gemini key present in local `.env` and Vercel env | Purged compromised key from `.env` (`GEMINI_API_KEY=`) | `.env` | Secret scan across workspace: **PASS** (0 occurrences) | Production Vercel env still holds old key until user rotates & updates Vercel |
| 2 | **HIGH** | Vercel served internal files (`/server.js`, `/portfolio-knowledge.js`, `/cv/cv_data.json`) with HTTP `200` | Added `.vercelignore` and terminal `404` route in `vercel.json` before `filesystem` | `.vercelignore`, `vercel.json` | Local Express: **PASS** (`404`); Vercel prod: **NOT TESTED** (pending deploy) | Local files unaffected; production remains `200` until deployed |
| 3 | **HIGH** | Missing `Content-Security-Policy` & HTTP security headers on Vercel/Express; initial CSP blocked `blob:` GLB textures & `DRACOLoader` Web Worker | Added `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, and `Content-Security-Policy` including `connect-src ... blob:` & `worker-src 'self' blob:` | `vercel.json`, `server.js`, `tests/server-security.test.js` | Automated header test + Browser + Lighthouse (`Best Practices: 100`, `0` console errors): **PASS** | `script-src` retains `'unsafe-inline'` for `index.html` inline theme script & `importmap` |
| 4 | **HIGH** | Missing Origin/CSRF validation on `POST /api/chat` | Added `isAllowedOrigin(req)` enforcing `403 FORBIDDEN_ORIGIN` on mismatched browser `Origin` | `lib/gemini-chat.js`, `api/chat.js`, `server.js` | `tests/gemini-chat.test.js` & `tests/server-security.test.js`: **PASS** | Non-browser clients without `Origin` are still rate-limited by IP |
| 5 | **HIGH** | No request timeout on server Gemini call or frontend `fetch('/api/chat')` | Added `25s` server `withTimeout` (`504 GATEWAY_TIMEOUT`) and `28s` client `AbortController` | `lib/gemini-chat.js`, `assistant-brain.js` | Automated timeout unit test (`504`): **PASS** | Slow network conditions >28s cancel cleanly with retry button |
| 6 | **MEDIUM** | `api/chat.js` used unbounded in-memory `rateBuckets` Map and raw `x-forwarded-for` | Added optional Upstash Redis REST pipeline (`UPSTASH_REDIS_REST_URL` / `TOKEN`), `x-vercel-forwarded-for` priority, and expired bucket pruning | `api/chat.js`, `.env.example` | Rate-limit burst test (`429`) on local handler: **PASS**; Upstash path: **NOT TESTED** (no Redis provisioned) | Without Upstash env vars or Vercel WAF rules, serverless rate limiting remains per-warm-instance |
| 7 | **MEDIUM** | Prompt injection via forged `history` turns & unbounded history char length; French CV title translation drift | Added `8,000`-char total history cap, untrusted-input rule in `systemInstruction`, and `cvFrenchTitles` | `lib/gemini-chat.js`, `portfolio-knowledge.js` | `validateHistory` & `loadPortfolioKnowledge` unit tests: **PASS** | Inherent LLM prompt-injection residual risk mitigated via output schema + action allowlist |
| 8 | **MEDIUM** | `cyber_hoodie_robot.glb` was `1.04 MB` uncompressed & dual WebGL booted eagerly, causing `101.7 s` Lighthouse TBT | Draco-compressed GLB to `339.68 KB` (`-67.3%`), added `DRACOLoader`, deferred dock WebGL until post-load/interaction, lazy-loaded `panelStage`, throttled dock FPS (`~28 fps`), capped `pixelRatio` (`1.5`) | `cyber_hoodie_robot.glb`, `robot-3d.js`, `assistant-3d.js` | Lighthouse Performance `41` → **`81`**, TBT `101,730 ms` → **`380 ms`**, visual check: **PASS** | Draco decoder loads from `cdn.jsdelivr.net`; requires internet access unless self-hosted |
| 9 | **MEDIUM** | GLB load failure left blank canvas; original `mat.map` leaked on dispose; missing `listening` mic state | Added `onLoadError` SVG fallback, tracked GLB `mat.map` in `createdTextures`, added `listening` pose | `robot-3d.js`, `assistant-3d.js` | Code inspection & runtime GLB load: **PASS**; simulated GLB 404 in browser: **NOT TESTED** | — |
| 10 | **MEDIUM** | `<input>` blocked `Shift+Enter`, `Escape` didn't restore focus, `360px` pose bar wrapped, `.ai-dock` overlapped mobile drawer | Converted `#ai-input` to auto-sizing `<textarea>`, restored `lastOpener` focus, added `dir="auto"`, adjusted `360px` styles & `.ai-dock` `z-index: 45` | `assistant-3d.js`, `assistant-3d.css` | Browser test at `360×800` & `1280×800`: **PASS** | Textarea 2-line English placeholder wraps slightly on `360px` |
| 11 | **LOW** | Missing `robots.txt` (`SEO: 91`) | Added `robots.txt` allowing `/` and disallowing `/api/` | `robots.txt`, `server.js` | Lighthouse `SEO`: **`100`**, `/robots.txt`: `200` **PASS** | — |

---

## 4. Detailed Companion Reports

- Security Assessment: `SECURITY_REPORT.md`
- Automated & Manual Tests: `TEST_RESULTS.md`
- Lighthouse & Asset Performance: `PERFORMANCE_REPORT.md`

---

## 5. Production Readiness Verdict

**Verdict: READY TO DEPLOY ONCE KEY IS ROTATED & CHANGES ARE PUSHED**  
Local code, automated tests (`9/9 PASS`), security controls, Lighthouse scores (`81 / 100 / 100 / 100`), and 3D Draco GLB rendering all pass locally. Production (`https://mohamed-saber-tata.vercel.app`) still runs commit `1cf4578` until you approve committing/pushing these local updates and set a newly rotated `GEMINI_API_KEY` in Vercel and `.env`.
