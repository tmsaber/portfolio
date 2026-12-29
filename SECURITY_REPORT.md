# Saber AI — Security Assessment Report

**Scope:** Frontend (`index.html`, `app.js`, `robot-3d.js`, `assistant-*.js/css`), Local Server (`server.js`), Vercel Serverless (`api/*.js`, `lib/gemini-chat.js`, `portfolio-knowledge.js`, `vercel.json`, `.vercelignore`), and Git Repository.

---

## 1. Secrets & Credential Hygiene

| Check | Scope | Status | Evidence & Notes |
|---|---|---|---|
| **Frontend Secret Scan** | Local & Prod | **PASS** | `tests/server-security.test.js` scans `index.html`, `app.js`, `robot-3d.js`, `assistant-brain.js`, `assistant-3d.js`, `assistant-3d.css` for API key patterns & `GEMINI_API_KEY`; 0 matches. |
| **Browser Network & Storage** | Local & Prod | **PASS** | Browser only calls same-origin `/api/chat` (`POST`). No `generativelanguage.googleapis.com` requests or keys in `localStorage`/`sessionStorage`. |
| **Git History Scan** | Git Repo | **PASS** | `git log --all -p -S ...` across all 3 commits (`bd508f7`, `82c38cf`, `1cf4578`) returned 0 credential matches. `.gitignore` excludes `.env`, `node_modules/`, `.vercel/`, `.agents/`. |
| **Previously Exposed Key Remediation** | Local `.env` / Vercel | **PASS (Local)** / **ACTION REQUIRED (Prod)** | Compromised key cleared from local `.env` (`GEMINI_API_KEY=`). **You must rotate the key in Google AI Studio** and update Vercel Environment Variables + local `.env`. |

---

## 2. Endpoint & Origin Protection

- **Original Problem:** `POST /api/chat` accepted cross-origin browser requests without checking `Origin`, risking third-party quota abuse.
- **Fix Implemented:** Added `isAllowedOrigin(req)` in `lib/gemini-chat.js` and enforced it in both `api/chat.js` and `server.js`, returning `403 FORBIDDEN_ORIGIN` when a mismatched `Origin` header is sent.
- **Test & Result:** Verified in `tests/gemini-chat.test.js` (`isAllowedOrigin`) and `tests/server-security.test.js` (`POST /api/chat` with `Origin: https://malicious-site.example` → `403`). **PASS (Local)**; **NOT TESTED** on Vercel production (awaiting deploy).

---

## 3. HTTP Security Headers & CSP

- **Original Problem:** Production lacked `Content-Security-Policy`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, and `Permissions-Policy`. Initial CSP also lacked `blob:` in `connect-src` and `worker-src`, breaking GLB texture decoding and `DRACOLoader` Web Workers.
- **Fix Implemented:** Configured identical headers in `server.js` and `vercel.json`:
  - `Content-Security-Policy`: `default-src 'self'; script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval' https://cdn.jsdelivr.net https://unpkg.com; worker-src 'self' blob:; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: blob:; connect-src 'self' blob: https://cdn.jsdelivr.net https://unpkg.com; frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'`
  - `X-Content-Type-Options: nosniff`
  - `X-Frame-Options: DENY`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy: camera=(), geolocation=()`
- **Test & Result:** Verified via `tests/server-security.test.js`, Lighthouse (`csp-xss: 1`, `errors-in-console: 1`, `0` console errors), and live browser verification of `cyber_hoodie_robot.glb` (`PASS` locally; `FAIL` on live production until deployed).
- **Remaining Limitation:** `script-src` retains `'unsafe-inline'` for the existing inline theme bootstrap script and `<script type="importmap">` in `index.html`.

---

## 4. Internal File Protection on Vercel

- **Original Problem:** Baseline check on `https://mohamed-saber-tata.vercel.app` showed `/server.js`, `/portfolio-knowledge.js`, and `/cv/cv_data.json` returning HTTP `200`.
- **Fix Implemented:** Created `.vercelignore` (excluding `server.js`, `tests/`, `design-system/`, `cv/*.py`, `*.md`, `.env*`) and added a terminal `404` route in `vercel.json` for `^/(server\.js|portfolio-knowledge\.js|lib/.*|cv/.*|package.*\.json|vercel\.json|.*\.md)$` before `"handle": "filesystem"`.
- **Test & Result:** Local `server.js` returns `404` (`PASS` in `tests/server-security.test.js`). Vercel `routes` tested against official Vercel JSON schema (`PASS`); live Vercel URL still serves `200` until deployed (**NOT TESTED** on prod).

---

## 5. Input Validation, XSS, Prompt Injection & Rate Limiting

- **XSS & Output Rendering:** `appendFormattedText()` in `assistant-3d.js` parses `**bold**` and `` `code` `` via `document.createTextNode()` and `element.textContent` (never inserting raw HTML). Tested with `<img src=x onerror="window.__xss=1"><b>test</b>` in browser → rendered safely as escaped text (**PASS**).
- **Action Validation:** `sanitizeActions()` restricts actions to an explicit enum allowlist and valid project slugs/sections/filters/themes, capping to 3 actions. Verified in `tests/gemini-chat.test.js` (**PASS**).
- **Input & History Validation:** Enforces `1–1,000` chars per message, `32 KB` Express body limit (`413`), max `16` turns, `1,500` chars/turn, and `8,000` total history chars, plus anti-prompt-injection instructions in `portfolio-knowledge.js` (**PASS**).
- **Rate Limiting:**
  - Local `server.js`: `express-rate-limit` (`30 req / 60s` per IP).
  - Vercel `api/chat.js`: Supports optional distributed **Upstash Redis REST** (`UPSTASH_REDIS_REST_URL` + `UPSTASH_REDIS_REST_TOKEN` via `fetch`, zero extra dependencies) and falls back to a bounded per-instance `rateBuckets` Map (`size > 500` purge) keyed by `x-vercel-forwarded-for`.
  - **Limitation:** Without Upstash Redis env vars or Vercel WAF Rate Limiting rules configured, Vercel serverless rate limiting is per-warm-instance rather than globally shared across regions/cold starts. Upstash branch is **NOT TESTED** against a live Redis instance.
- **Privacy:** Conversation history is ephemeral in browser memory (`conversationHistory`) and cleared on refresh or Clear Chat. User prompts are transmitted to Google Gemini API for inference; adding a brief UI privacy notice is recommended if required by local regulations.
