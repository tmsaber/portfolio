# Saber AI — Test Results Report

**Test Date:** 2026-12-29  
**Environments:**
- **Local:** `http://localhost:8080` (`node server.js`, Node `v22.15.0`, Windows 11)
- **Production (Baseline Read-Only):** `https://mohamed-saber-tata.vercel.app` (`1cf4578`)

---

## 1. Automated Test Suite (`npm test` → `node --test tests/*.test.js`)

Executed **locally** after final fixes (uses safe mocked Gemini clients—zero real credentials in `tests/`).  
**Result:** **9 / 9 PASS** (`0` failures, `1,518 ms` total).

| Test | Environment | Status | Evidence / Verified Assertions |
|---|---|---|---|
| `loadPortfolioKnowledge loads verified portfolio data without secrets` | Local | **PASS** | Verifies `cv/cv_data.json`, `cvFrenchTitles`, project docs (`satim`, `pedagogique`, `fruit`), untrusted-text grounding rule, and no secret leaks |
| `sanitizeActions enforces strict allowlists and local autoRun rules` | Local | **PASS** | Drops invalid target `evil_slug`, forces `autoRun: true` on `set_theme`, caps output at 3 valid actions |
| `validateHistory filters invalid turns and enforces total char budget` | Local | **PASS** | Drops `system` role and whitespace turns; enforces `8,000`-char total history cap |
| `isAllowedOrigin permits same-host/localhost/Vercel and blocks third-party origins` | Local | **PASS** | Allows `localhost:8080`, `mohamed-saber-tata.vercel.app`; blocks `https://evil-attacker.example` |
| `processChatRequest handles negative and error cases without silent fallback` | Local | **PASS** | Verified `500 MISSING_API_KEY`, `400 INVALID_INPUT`, `400 MESSAGE_TOO_LONG`, `401`/`429`/`503` `GEMINI_API_ERROR`, `502 INVALID_MODEL_OUTPUT`, `502 EMPTY_RESPONSE`, `504 GATEWAY_TIMEOUT` |
| `processChatRequest forwards multi-turn history and validates structured output` | Local | **PASS** | Verified 2 prior turns + current turn + `project/satim` context passed to Gemini |
| `Express server enforces security headers, static allowlist, origin checks, and payload limits` | Local | **PASS** | `200` on `/`, `/robots.txt`, `/cyber_hoodie_robot.glb`; `404` on `/.env`, `/server.js`, `/package.json`, `/cv/cv_data.json`, `/lib/gemini-chat.js`; CSP includes `blob:` in `connect-src` & `worker-src`; `403` bad Origin; `413` >32 KB |
| `Vercel serverless handlers enforce method, JSON, origin, and rate limit checks` | Local | **PASS** | `405` on wrong HTTP method, `403` bad Origin, `400` malformed JSON, `429` after 30-request burst |
| `Frontend source files contain zero API credentials or unsafe message HTML injection` | Local | **PASS** | Scans 6 frontend files for secret patterns & verifies `createTextNode` DOM escaping |

---

## 2. Live Gemini AI Intelligence Tests (Local Backend Prior to Key Purge)

Executed against `http://localhost:8080/api/chat` (`gemini-3.5-flash-lite`) before purging the compromised key from `.env`.

| Test | Environment | Status | Latency | Verified Result |
|---|---|---|---:|---|
| Q1: Technical SATIM explanation | Local Live | **PASS** | 4,638 ms | 772,826 rows, 114 `NaN` outages, 51 features, CQR, 8.36% +1h WAPE, TreeSHAP |
| Q2: Follow-up — limitations | Local Live | **PASS** | 6,995 ms | Retains context; cited secondary Recharts/SQLite status notes |
| Q3: Follow-up — improvements | Local Live | **PASS** | 8,656 ms | Proposed wiring Recharts widgets, Dockerizing Phase 2/OR-Tools, expanding tests |
| Q4: Compare with other forecasting project | Local Live | **PASS** | 7,362 ms | Contrasted SATIM (`LightGBM`+`CQR`) vs Cloud Cost Optimizer (`SARIMAX`+`Spot`) |
| Q5: Explain difference to non-technical recruiter | Local Live | **PASS** | 8,494 ms | Clear non-technical analogy for bank payment traffic vs cloud server spend |
| Q6: Best Computer Vision project | Local Live | **PASS** | 7,879 ms | **FreshClass** (`MobileNetV2`, ~14,800 images, 12 classes, `96.3%` accuracy) |
| Q7: Challenges faced across projects | Local Live | **PASS** | 7,306 ms | Horizon-safe lags, CM/TD/TP conflicts, Keras `2.x`/`3.x` fix, Darija NLP |
| Q8: Answer previous question in French | Local Live | **PASS** | 6,203 ms | Retained Q7 context; accurate French reply + French action chips |
| Q9: Summarize in Arabic | Local Live | **PASS** | 6,494 ms | Retained Q7–Q8 context; accurate Arabic summary + RTL chip |
| Q10: Thesis grade & Formula 1 internship | Local Live | **PASS** | 3,516 ms | Admitted neither exists in portfolio (`mood=thinking`) |
| Conversation Reset (`history=[]`, `"that project"`) | Local Live | **PASS** | 6,519 ms | Asked which project rather than leaking prior context |
| 3 Concurrent EN/FR/AR Conversations | Local Live | **PASS** | 2,076–5,932 ms | Independent HTTP `200` replies across all 3 parallel calls |

---

## 3. Browser, 3D GLB, UX & Production Checks

| Check | Environment | Status | Evidence |
|---|---|---|---|
| Draco GLB load & CSP `worker-src` + `connect-src blob:` | Local Browser | **PASS** | `cyber_hoodie_robot.glb`, `DRACOLoader.js`, `draco_decoder.wasm` all HTTP `200`; `0` CSP/console errors; cyan hoodie + decals rendered |
| `Wave` & `Celebrate` 3D animations | Local Browser | **PASS** | Visually verified raised/spread arms & celebrating eyes (`step_70.png`, `step_72.png`) |
| Responsive layout (`360`, `390`, `768`, `1024`, `1280`, `1920`) | Local Browser | **PASS** | `0` horizontal overflow across all 6 LTR + 2 RTL viewports; 5 pose buttons fit 1 row at `360×800`; mobile drawer covers dock |
| `Shift+Enter` vs `Enter` & `Escape` focus return | Local Browser | **PASS** | `Shift+Enter` inserts newline (`Line 1` / `Line 2`), `Enter` submits, `Escape` returns focus to `#ai-dock-open-btn` |
| XSS payload (`<img src=x onerror=...><b>test</b>`) | Local Browser | **PASS** | Escaped as literal text; `0` injected `<img>`/`<b>` nodes; `0` console errors |
| WebGL disabled / GLB 404 fallback in live browser | Local Browser | **NOT TESTED** | Code paths inspected (`buildFallbackSvg()` + `onLoadError`), not fault-injected live in browser |
| Production `/api/health` (`1cf4578`) | Production | **PASS** | `GET https://mohamed-saber-tata.vercel.app/api/health` → `200 OK` |
| Production post-audit security headers & `/server.js` block | Production | **FAIL (Pending Deploy)** | Production still runs `1cf4578` without the local `vercel.json` / `.vercelignore` updates |
