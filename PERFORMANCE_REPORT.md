# Saber AI — Performance Audit Report

**Measurement Tool:** Google Lighthouse CLI (headless Chrome, mobile emulation, CPU throttling) + Browser Network Inspection  
**Target:** `http://localhost:8080/`

---

## 1. Before vs. After Lighthouse Comparison (Local)

| Metric / Category | Baseline (`1.04 MB` GLB, Eager Dual WebGL, Missing CSP) | Post-Optimization (`339.68 KB` Draco GLB, Lazy WebGL, Clean CSP) | Delta | Status |
|---|---:|---:|---:|---|
| **Performance Score** | **41 / 100** | **81 / 100** | **+40 pts** | **PASS** |
| **Accessibility Score** | **100 / 100** | **100 / 100** | `0` | **PASS** |
| **Best Practices Score** | **93 / 100** | **100 / 100** | **+7 pts** | **PASS** |
| **SEO Score** | **91 / 100** | **100 / 100** | **+9 pts** | **PASS** |
| **First Contentful Paint (FCP)** | `3.5 s` | `2.3 s` | **-1.2 s (-34%)** | **PASS** |
| **Largest Contentful Paint (LCP)** | `4.7 s` | `3.2 s` | **-1.5 s (-32%)** | **PASS** |
| **Total Blocking Time (TBT)** | `101,730 ms` | `380 ms` | **-99.6%** | **PASS** |
| **Cumulative Layout Shift (CLS)** | `0.019` | `0` | **-0.019** | **PASS** |
| **Speed Index** | `6.0 s` | `2.4 s` | **-3.6 s (-60%)** | **PASS** |
| **Time to Interactive (TTI)** | `153.7 s` | `4.1 s` | **-97.3%** | **PASS** |
| **Initial Total Byte Weight** | `1,703 KiB` | `437 KiB` | **-74.3%** | **PASS** |
| **Console Errors** | `6` (CSP `blob:`) | `0` | **Fixed** | **PASS** |

---

## 2. 3D Asset & Runtime Optimizations Applied

1. **Draco Mesh Compression (`cyber_hoodie_robot.glb`):**
   - Original Blender GLB: `1,038,568` bytes (`1.04 MB`, `97` meshes, `24,843` vertices, `47,142` triangles).
   - Draco-compressed GLB (`@gltf-transform/cli draco`): **`339,680` bytes (`339.68 KB`, `-67.3%`)** while preserving all `107` node names, `11` materials, and the `hoodie_decals` RGBA texture.
   - Wired `DRACOLoader` in `robot-3d.js` using Three.js `0.170.0` Draco decoder (`cdn.jsdelivr.net`).
2. **Deferred & Lazy WebGL Initialization (`assistant-3d.js`):**
   - Removed eager static `import './robot-3d.js'` and dual startup `WebGLRenderer` + `PMREMGenerator` compilation.
   - Dock 3D boots lazily via dynamic `import('./robot-3d.js')` on first user interaction (`pointerdown`/`scroll`/`keydown`/`pointerenter`) or `2,600 ms` after `load`.
   - Studio panel 3D (`panelStage`) initializes lazily only when `#ai-assistant-panel` is opened.
3. **Runtime GPU & Frame Budget (`robot-3d.js`):**
   - Capped `renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))`.
   - Throttled compact dock `requestAnimationFrame` to `~28 fps` (`36 ms`) and paused rendering when `document.hidden` is true.
   - Tracked original GLB `mat.map` texture in `createdTextures` for full `.dispose()` cleanup.

---

## 3. Remaining Performance Notes & Limitations

- **DOM Size (`1,611` elements):** Lighthouse flagged DOM size (`dom-size` audit) due to the rich inline project case studies in `index.html`. Left untouched to preserve the single-page portfolio architecture with zero regressions.
- **Mesh Draw Calls (`97` meshes in GLB):** Even after Draco byte compression, the Blender export contains 97 separate mesh nodes (`97` draw calls per frame). This renders smoothly at `~28–60 fps` on modern devices, and could be optimized further in Blender by merging static sub-meshes (e.g. boot screws/static parts) if desired later.
- **Production Lighthouse:** Not yet run against `https://mohamed-saber-tata.vercel.app` because local performance fixes have not been deployed yet (**NOT TESTED** on prod).
