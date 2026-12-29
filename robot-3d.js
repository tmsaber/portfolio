/**
 * 3D AI Robot Companion — Loads the user's custom cyber_hoodie_robot.glb model in Three.js.
 * Automatically removes the GLB studio cyclorama, normalizes framing, builds head/eye/mouth/arm pivots,
 * and animates cursor gaze tracking, blinking, 5-bar chest equalizer, 360° drag-to-orbit with inertia,
 * gestures (idle, wave, thinking, speaking, happy, scan), and light/dark studio lighting.
 */

import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';

const MODEL_URL = './cyber_hoodie_robot.glb';
const DRACO_DECODER_PATH = 'https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/libs/draco/gltf/';
let cachedGlbPromise = null;
let sharedDracoLoader = null;

function getDracoLoader() {
  if (!sharedDracoLoader) {
    sharedDracoLoader = new DRACOLoader();
    sharedDracoLoader.setDecoderPath(DRACO_DECODER_PATH);
  }
  return sharedDracoLoader;
}

function fetchGlbArrayBuffer() {
  if (!cachedGlbPromise) {
    cachedGlbPromise = fetch(MODEL_URL).then((res) => {
      if (!res.ok) throw new Error(`Failed to load ${MODEL_URL} (${res.status})`);
      return res.arrayBuffer();
    });
  }
  return cachedGlbPromise.then((buf) => buf.slice(0));
}

function createPivotAtObjectCenter(parent, targetObj) {
  parent.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(targetObj);
  const centerWorld = new THREE.Vector3();
  box.getCenter(centerWorld);
  const centerLocal = parent.worldToLocal(centerWorld.clone());

  const pivot = new THREE.Group();
  pivot.position.copy(centerLocal);
  parent.add(pivot);
  pivot.attach(targetObj);
  return pivot;
}

function compositeHoodieTexture(decalTexture) {
  const img = decalTexture?.image;
  const size = img?.width || 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  // Rich sky-cyan to deep cobalt gradient matching the character design
  const grad = ctx.createLinearGradient(0, 0, 0, size);
  grad.addColorStop(0.0, '#58D3F8');
  grad.addColorStop(0.55, '#41BCEB');
  grad.addColorStop(1.0, '#2759A5');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  if (img) {
    ctx.drawImage(img, 0, 0, size, size);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.flipY = decalTexture.flipY;
  tex.anisotropy = 4;
  return tex;
}

function prepareCyberRobotRig(gltf) {
  const root = new THREE.Group();
  const sceneRoot = gltf.scene;
  const clonedMaterials = [];
  const createdTextures = [];

  // Hide studio cyclorama / backdrop meshes embedded in the GLB
  const toRemove = [];
  sceneRoot.traverse((obj) => {
    if (obj.name && obj.name.toLowerCase().includes('studio_cyclorama')) {
      toRemove.push(obj);
    }
  });
  toRemove.forEach((obj) => obj.parent && obj.parent.remove(obj));

  // Calibrate GLB PBR materials (composite hoodie decals onto cyan gradient + studio metal balance)
  const enhancedMats = new Map();
  sceneRoot.traverse((obj) => {
    if (!obj.isMesh || !obj.material) return;
    const mat = obj.material;
    if (enhancedMats.has(mat.uuid)) {
      obj.material = enhancedMats.get(mat.uuid);
      return;
    }
    const nextMat = mat.clone();
    if (mat.name === 'Mat_Hoodie') {
      if (mat.map && mat.map.image) {
        createdTextures.push(mat.map);
        const compTex = compositeHoodieTexture(mat.map);
        createdTextures.push(compTex);
        nextMat.map = compTex;
      } else {
        nextMat.color.setHex(0x46c2ee);
      }
      nextMat.metalness = 0.06;
      nextMat.roughness = 0.44;
      nextMat.envMapIntensity = 0.65;
    } else if (mat.name === 'Mat_DarkMetal') {
      nextMat.color.setHex(0x1e3052);
      nextMat.metalness = 0.68;
      nextMat.roughness = 0.34;
      nextMat.envMapIntensity = 0.42;
    } else if (mat.name === 'Mat_Silver') {
      nextMat.color.setHex(0xa8b6c9);
      nextMat.metalness = 0.86;
      nextMat.roughness = 0.25;
      nextMat.envMapIntensity = 0.72;
    } else if (mat.name === 'Mat_Gunmetal') {
      nextMat.color.setHex(0x435470);
      nextMat.metalness = 0.78;
      nextMat.roughness = 0.32;
      nextMat.envMapIntensity = 0.6;
    } else if (mat.name === 'Mat_CyanGlow') {
      nextMat.color.setHex(0x4ef0ff);
      nextMat.emissive.setHex(0x00d8ff);
      nextMat.emissiveIntensity = 1.6;
    }
    nextMat.needsUpdate = true;
    enhancedMats.set(mat.uuid, nextMat);
    clonedMaterials.push(nextMat);
    obj.material = nextMat;
  });

  const robotRoot = sceneRoot.getObjectByName('Robot_Root') || sceneRoot;

  // Normalize bounding box to height ~2.14, centered at X=0, Z=0, feet at Y=-1.04
  sceneRoot.updateMatrixWorld(true);
  const rawBox = new THREE.Box3().setFromObject(robotRoot);
  const rawSize = new THREE.Vector3();
  const rawCenter = new THREE.Vector3();
  rawBox.getSize(rawSize);
  rawBox.getCenter(rawCenter);

  const targetHeight = 2.14;
  const scale = rawSize.y > 0.001 ? targetHeight / rawSize.y : 1;

  const modelHolder = new THREE.Group();
  modelHolder.scale.setScalar(scale);
  modelHolder.position.set(
    -rawCenter.x * scale,
    -rawBox.min.y * scale - 1.04,
    -rawCenter.z * scale
  );
  modelHolder.add(sceneRoot);
  root.add(modelHolder);
  root.updateMatrixWorld(true);

  // Build head pivot at neck height (~0.94 in Robot_Root local space)
  const headPivot = new THREE.Group();
  headPivot.position.set(0, 0.94, 0);
  robotRoot.add(headPivot);

  const headPartNames = ['Head', 'Hood', 'Eye_L', 'Eye_R', 'Mouth', 'EarPod_L', 'EarPod_R'];
  for (const name of headPartNames) {
    const part = robotRoot.getObjectByName(name);
    if (part) headPivot.attach(part);
  }

  // Eye & mouth pivots centered on their geometry bounds for clean blink/speak scaling
  const eyeL = headPivot.getObjectByName('Eye_L');
  const eyeR = headPivot.getObjectByName('Eye_R');
  const mouth = headPivot.getObjectByName('Mouth');
  const eyeLPivot = eyeL ? createPivotAtObjectCenter(headPivot, eyeL) : null;
  const eyeRPivot = eyeR ? createPivotAtObjectCenter(headPivot, eyeR) : null;
  const mouthPivot = mouth ? createPivotAtObjectCenter(headPivot, mouth) : null;

  // Arms & hands (keep their GLB rest quaternions)
  const armL = robotRoot.getObjectByName('Arm_L_Group');
  const armR = robotRoot.getObjectByName('Arm_R_Group');
  const handL = robotRoot.getObjectByName('Hand_L_Group');
  const handR = robotRoot.getObjectByName('Hand_R_Group');

  const baseArmLQuat = armL ? armL.quaternion.clone() : new THREE.Quaternion();
  const baseArmRQuat = armR ? armR.quaternion.clone() : new THREE.Quaternion();
  const baseHandLQuat = handL ? handL.quaternion.clone() : new THREE.Quaternion();
  const baseHandRQuat = handR ? handR.quaternion.clone() : new THREE.Quaternion();

  // Clone emissive materials on chest LED bars, eyes, and earpod rings for independent animation
  const eqBars = [];
  const eqBarMats = [];
  for (let i = 0; i < 5; i++) {
    const bar = robotRoot.getObjectByName(`ChestLED_Bar_${i}`);
    if (bar && bar.isMesh && bar.material) {
      const mat = bar.material.clone();
      bar.material = mat;
      eqBars.push(bar);
      eqBarMats.push(mat);
      clonedMaterials.push(mat);
    }
  }

  let eyeMat = null;
  [eyeL, eyeR].forEach((e) => {
    if (e && e.isMesh && e.material) {
      if (!eyeMat) {
        eyeMat = e.material.clone();
        clonedMaterials.push(eyeMat);
      }
      e.material = eyeMat;
    }
  });

  let earGlowMat = null;
  ['EarPod_L_CyanRing', 'EarPod_R_CyanRing'].forEach((n) => {
    const ring = headPivot.getObjectByName(n);
    if (ring && ring.isMesh && ring.material) {
      if (!earGlowMat) {
        earGlowMat = ring.material.clone();
        clonedMaterials.push(earGlowMat);
      }
      ring.material = earGlowMat;
    }
  });

  // Subtle holographic hover ring beneath boots
  const hoverRingGeo = new THREE.RingGeometry(0.54, 0.60, 48);
  const hoverRingMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.26,
    side: THREE.DoubleSide
  });
  const hoverRing = new THREE.Mesh(hoverRingGeo, hoverRingMat);
  hoverRing.rotation.x = -Math.PI / 2;
  hoverRing.position.y = -1.04;
  root.add(hoverRing);
  clonedMaterials.push(hoverRingMat);

  return {
    root,
    headPivot,
    eyeLPivot,
    eyeRPivot,
    mouthPivot,
    armL,
    armR,
    handL,
    handR,
    baseArmLQuat,
    baseArmRQuat,
    baseHandLQuat,
    baseHandRQuat,
    eqBars,
    eqBarMats,
    eyeMat,
    earGlowMat,
    hoverRing,
    hoverRingMat,
    dispose() {
      createdTextures.forEach((t) => t.dispose());
      clonedMaterials.forEach((m) => m.dispose());
      root.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          mats.forEach((m) => m.dispose());
        }
      });
    }
  };
}

export class RobotStage {
  constructor(canvas, options = {}) {
    this.canvas = canvas;
    this.compact = Boolean(options.compact);
    this.onInteract = options.onInteract || null;
    this.onLoadError = options.onLoadError || null;
    this.reducedMotion = Boolean(options.reducedMotion);
    this.paused = false;

    this.state = 'idle'; // idle | thinking | speaking | happy | wave | scan
    this.stateUntil = 0;
    this.pointerNDC = new THREE.Vector2(0, 0);
    this.smoothedPointer = new THREE.Vector2(0, 0);

    // Drag-to-orbit state with inertia
    this.isDragging = false;
    this.dragMoved = false;
    this.lastPointerX = 0;
    this.lastPointerY = 0;
    this.userYaw = -0.22;
    this.userPitch = 0.04;
    this.yawVelocity = 0;
    this.pitchVelocity = 0;

    this.blinkTimer = 2.6;
    this.blinkPhase = 0;
    this.clock = new THREE.Clock();
    this.elapsed = 0;
    this.rafId = null;
    this.visible = true;
    this.webglReady = false;
    this.rig = null;
    this.destroyed = false;

    this._tmpEuler = new THREE.Euler();
    this._tmpQuat = new THREE.Quaternion();

    this.initRenderer();
  }

  initRenderer() {
    try {
      this.renderer = new THREE.WebGLRenderer({
        canvas: this.canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance'
      });
    } catch {
      this.webglReady = false;
      return;
    }

    this.webglReady = true;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;

    this.scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
    this.scene.environment = this.envRT.texture;
    this.scene.environmentIntensity = 0.55;
    pmrem.dispose();

    this.camera = new THREE.PerspectiveCamera(34, 1, 0.1, 30);
    this.camera.position.set(0, 0.06, this.compact ? 4.45 : 4.75);
    this.camera.lookAt(0, -0.02, 0);

    // Studio 3-point + cyan rim lighting
    this.ambientLight = new THREE.AmbientLight(0xdbeafe, 0.6);
    this.keyLight = new THREE.DirectionalLight(0xffffff, 1.5);
    this.keyLight.position.set(2.5, 4.2, 3.6);

    this.rimLight = new THREE.DirectionalLight(0x38bdf8, 1.8);
    this.rimLight.position.set(-3.2, 2.0, -2.5);

    this.fillLight = new THREE.PointLight(0x60a5fa, 1.0, 10);
    this.fillLight.position.set(2.2, -0.6, 2.4);

    this.scene.add(this.ambientLight, this.keyLight, this.rimLight, this.fillLight);

    this.bindEvents();
    this.resize();
    this.loadModel();
    this.startLoop();
  }

  async loadModel() {
    try {
      const buffer = await fetchGlbArrayBuffer();
      if (this.destroyed) return;
      const loader = new GLTFLoader();
      loader.setDRACOLoader(getDracoLoader());
      loader.parse(
        buffer,
        '',
        (gltf) => {
          if (this.destroyed) return;
          this.rig = prepareCyberRobotRig(gltf);
          this.rig.root.rotation.y = this.userYaw;
          this.scene.add(this.rig.root);
          this.setTheme(document.documentElement.classList.contains('light'));
          this.renderFrame(0);
        },
        (err) => {
          console.error('[Robot3D] GLB parse failed:', err);
          if (this.onLoadError) this.onLoadError(err);
        }
      );
    } catch (err) {
      console.error('[Robot3D] Failed to load cyber_hoodie_robot.glb:', err);
      if (this.onLoadError) this.onLoadError(err);
    }
  }

  bindEvents() {
    this._onPointerMove = (e) => {
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      this.pointerNDC.x = (e.clientX / w) * 2 - 1;
      this.pointerNDC.y = -((e.clientY / h) * 2 - 1);

      if (this.isDragging) {
        const dx = e.clientX - this.lastPointerX;
        const dy = e.clientY - this.lastPointerY;
        if (Math.abs(dx) > 2 || Math.abs(dy) > 2) this.dragMoved = true;
        this.userYaw += dx * 0.012;
        this.userPitch = THREE.MathUtils.clamp(this.userPitch + dy * 0.008, -0.35, 0.42);
        this.yawVelocity = dx * 0.012;
        this.pitchVelocity = dy * 0.008;
        this.lastPointerX = e.clientX;
        this.lastPointerY = e.clientY;
      }
    };

    this._onPointerDown = (e) => {
      if (e.button !== 0) return;
      this.isDragging = true;
      this.dragMoved = false;
      this.lastPointerX = e.clientX;
      this.lastPointerY = e.clientY;
      this.yawVelocity = 0;
      this.pitchVelocity = 0;
      if (this.canvas.setPointerCapture) {
        try { this.canvas.setPointerCapture(e.pointerId); } catch {}
      }
    };

    this._onPointerUp = () => {
      if (!this.isDragging) return;
      this.isDragging = false;
      if (!this.dragMoved && this.onInteract) {
        this.onInteract();
      }
    };

    this._onDblClick = () => this.resetView();

    window.addEventListener('pointermove', this._onPointerMove, { passive: true });
    this.canvas.addEventListener('pointerdown', this._onPointerDown);
    window.addEventListener('pointerup', this._onPointerUp);
    this.canvas.addEventListener('dblclick', this._onDblClick);

    if ('ResizeObserver' in window) {
      this._ro = new ResizeObserver(() => {
        if (this._resizeRaf) cancelAnimationFrame(this._resizeRaf);
        this._resizeRaf = requestAnimationFrame(() => this.resize());
      });
      this._ro.observe(this.canvas);
    }
  }

  resize() {
    if (!this.webglReady) return;
    const rect = this.canvas.getBoundingClientRect();
    const width = Math.max(80, Math.round(rect.width));
    const height = Math.max(80, Math.round(rect.height));
    this.renderer.setSize(width, height, false);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    if (this.paused || this.reducedMotion) {
      this.renderFrame(0);
    }
  }

  setTheme(isLight) {
    if (!this.webglReady) return;
    this.ambientLight.intensity = isLight ? 0.86 : 0.6;
    this.keyLight.intensity = isLight ? 1.7 : 1.5;
    this.rimLight.color.setHex(isLight ? 0x0284c7 : 0x38bdf8);
    if (this.rig) {
      this.rig.hoverRingMat.color.setHex(isLight ? 0x0369a1 : 0x38bdf8);
      this.rig.hoverRingMat.opacity = isLight ? 0.20 : 0.26;
    }
    if (this.paused || this.reducedMotion) this.renderFrame(0);
  }

  setState(state, durationMs = 0) {
    this.state = state;
    this.stateUntil = durationMs > 0 ? performance.now() + durationMs : 0;
  }

  setPaused(paused) {
    this.paused = paused;
    if (!paused) {
      this.clock.getDelta();
    } else {
      this.renderFrame(0);
    }
  }

  setReducedMotion(reduced) {
    this.reducedMotion = reduced;
    if (reduced) this.renderFrame(0);
  }

  setVisible(visible) {
    this.visible = visible;
    if (visible) {
      this.clock.getDelta();
      this.resize();
      this.renderFrame(0);
    }
  }

  resetView() {
    this.userYaw = -0.22;
    this.userPitch = 0.04;
    this.yawVelocity = 0;
    this.pitchVelocity = 0;
    this.setState('wave', 1800);
  }

  startLoop() {
    this._lastTick = 0;
    const minInterval = this.compact ? 36 : 0; // ~28fps on compact dock, full vsync in studio panel
    const tick = (now) => {
      this.rafId = requestAnimationFrame(tick);
      if (!this.visible || document.hidden) return;
      if (minInterval && now - this._lastTick < minInterval && !this.isDragging) return;
      this._lastTick = now;
      const dt = Math.min(this.clock.getDelta(), 0.05);
      if (!this.paused && !this.reducedMotion) {
        this.renderFrame(dt);
      } else if (this.isDragging || Math.abs(this.yawVelocity) > 0.001) {
        this.renderFrame(dt);
      }
    };
    this.rafId = requestAnimationFrame(tick);
  }

  applyArmOffset(arm, baseQuat, rx, ry, rz, lerpFactor) {
    if (!arm) return;
    this._tmpEuler.set(rx, ry, rz, 'XYZ');
    this._tmpQuat.setFromEuler(this._tmpEuler);
    const target = baseQuat.clone().multiply(this._tmpQuat);
    arm.quaternion.slerp(target, lerpFactor);
  }

  renderFrame(dt) {
    if (!this.webglReady) return;
    const activeMotion = !this.paused && !this.reducedMotion;
    if (activeMotion) this.elapsed += dt;
    const t = this.elapsed;

    if (this.stateUntil > 0 && performance.now() > this.stateUntil) {
      this.state = 'idle';
      this.stateUntil = 0;
    }

    if (!this.isDragging) {
      this.userYaw += this.yawVelocity;
      this.userPitch = THREE.MathUtils.clamp(this.userPitch + this.pitchVelocity, -0.35, 0.42);
      this.yawVelocity *= 0.91;
      this.pitchVelocity *= 0.91;
    }

    this.smoothedPointer.lerp(this.pointerNDC, 0.1);

    const rig = this.rig;
    if (!rig) {
      this.renderer.render(this.scene, this.camera);
      return;
    }

    // Root floating & orbit
    let hoverY = activeMotion ? Math.sin(t * 2.1) * 0.038 : 0;
    let bounceRot = 0;
    if (this.state === 'happy' && activeMotion) {
      hoverY += Math.abs(Math.sin(t * 9)) * 0.085;
      bounceRot = Math.sin(t * 7) * 0.07;
    } else if (this.state === 'speaking' && activeMotion) {
      hoverY += Math.sin(t * 6.5) * 0.022;
    }

    rig.root.position.y = hoverY;
    rig.root.rotation.y = THREE.MathUtils.lerp(rig.root.rotation.y, this.userYaw + bounceRot, 0.18);
    rig.root.rotation.x = THREE.MathUtils.lerp(rig.root.rotation.x, this.userPitch, 0.18);

    const ringScale = 1 + (activeMotion ? Math.sin(t * 2.1) * 0.035 : 0);
    rig.hoverRing.scale.set(ringScale, ringScale, 1);
    rig.hoverRing.position.y = -1.04 - hoverY * 0.5;

    // Head cursor tracking & mood tilt
    const targetHeadYaw = THREE.MathUtils.clamp(this.smoothedPointer.x * 0.34, -0.38, 0.38);
    const targetHeadPitch = THREE.MathUtils.clamp(-this.smoothedPointer.y * 0.22, -0.22, 0.24);
    let headTiltZ = 0;
    if (this.state === 'thinking') headTiltZ = 0.14 + Math.sin(t * 2.4) * 0.04;
    else if (this.state === 'listening') headTiltZ = -0.14 + Math.sin(t * 2.0) * 0.03;
    else if (this.state === 'wave') headTiltZ = -0.10;
    else if (this.state === 'speaking') headTiltZ = Math.sin(t * 3.8) * 0.045;
    else if (this.state === 'scan') headTiltZ = Math.sin(t * 1.5) * 0.08;

    rig.headPivot.rotation.y = THREE.MathUtils.lerp(rig.headPivot.rotation.y, activeMotion ? targetHeadYaw : 0, 0.1);
    rig.headPivot.rotation.x = THREE.MathUtils.lerp(rig.headPivot.rotation.x, activeMotion ? targetHeadPitch : 0, 0.1);
    rig.headPivot.rotation.z = THREE.MathUtils.lerp(rig.headPivot.rotation.z, headTiltZ, 0.12);

    // Blinking & eye expression
    if (activeMotion) {
      this.blinkTimer -= dt;
      if (this.blinkTimer <= 0) {
        this.blinkPhase = 1.0;
        this.blinkTimer = 2.4 + Math.random() * 2.8;
      }
      if (this.blinkPhase > 0) {
        this.blinkPhase = Math.max(0, this.blinkPhase - dt * 6.5);
      }
    }
    const blinkScale = this.blinkPhase > 0 ? Math.max(0.12, Math.abs(Math.cos(this.blinkPhase * Math.PI))) : 1;

    let eyeScaleY = blinkScale;
    let eyeScaleX = 1;
    let eyeIntensity = 1.6;
    if (this.state === 'happy') {
      eyeScaleY = 0.54 * blinkScale;
      eyeScaleX = 1.12;
      eyeIntensity = 2.2;
    } else if (this.state === 'thinking') {
      eyeScaleY = 0.78 * blinkScale;
      eyeIntensity = 1.3 + Math.sin(t * 7) * 0.65;
    } else if (this.state === 'speaking') {
      eyeScaleY = (0.94 + Math.sin(t * 10) * 0.06) * blinkScale;
      eyeIntensity = 1.85 + Math.sin(t * 12) * 0.4;
    } else if (this.state === 'scan') {
      eyeScaleX = 1.08;
      eyeIntensity = 2.1;
    }

    if (rig.eyeLPivot) rig.eyeLPivot.scale.set(eyeScaleX, eyeScaleY, 1);
    if (rig.eyeRPivot) rig.eyeRPivot.scale.set(eyeScaleX, eyeScaleY, 1);
    if (rig.eyeMat && 'emissiveIntensity' in rig.eyeMat) {
      rig.eyeMat.emissiveIntensity = eyeIntensity;
    }
    if (rig.earGlowMat && 'emissiveIntensity' in rig.earGlowMat) {
      rig.earGlowMat.emissiveIntensity =
        this.state === 'thinking' || this.state === 'scan' || this.state === 'listening'
          ? 1.9 + Math.sin(t * 9) * 1.0
          : 1.5;
    }

    // Mouth speaking pulse
    if (rig.mouthPivot) {
      if (this.state === 'speaking' && activeMotion) {
        rig.mouthPivot.scale.set(1.08, 1 + Math.abs(Math.sin(t * 14)) * 0.55, 1);
      } else if (this.state === 'happy') {
        rig.mouthPivot.scale.set(1.2, 0.85, 1);
      } else {
        rig.mouthPivot.scale.set(1, 1, 1);
      }
    }

    // 5-bar chest LED equalizer
    rig.eqBars.forEach((bar, idx) => {
      let level = 0.85;
      let intensity = 1.4;
      if (this.state === 'speaking') {
        level = 0.5 + Math.abs(Math.sin(t * 13 + idx * 1.25)) * 0.7;
        intensity = 1.4 + level * 1.4;
      } else if (this.state === 'thinking' || this.state === 'scan') {
        const wave = Math.sin(t * 7 - idx * 0.9);
        level = 0.65 + Math.max(0, wave) * 0.45;
        intensity = 1.0 + Math.max(0, wave) * 2.0;
      } else if (this.state === 'happy') {
        level = 1.08;
        intensity = 2.4;
      } else {
        const idleWave = 0.5 + 0.5 * Math.sin(t * 2.2 + idx * 0.6);
        level = 0.82 + idleWave * 0.22;
        intensity = 1.2 + idleWave * 0.9;
      }
      bar.scale.x = activeMotion ? level : 0.92;
      if ('emissiveIntensity' in rig.eqBarMats[idx]) {
        rig.eqBarMats[idx].emissiveIntensity = intensity;
      }
    });

    // Articulated arm gestures (viewer's right = Arm_L_Group at +X; viewer's left = Arm_R_Group at -X)
    let armLRx = 0, armLRy = 0, armLRz = 0;
    let armRRx = 0, armRRy = 0, armRRz = 0;

    if (activeMotion) {
      const idleSwing = Math.sin(t * 2.1) * 0.04;
      armLRz += idleSwing;
      armRRz -= idleSwing;

      if (this.state === 'wave') {
        armLRz = 1.85 + Math.sin(t * 11) * 0.34;
        armLRx = -0.32;
      } else if (this.state === 'happy') {
        armLRz = 1.35 + Math.sin(t * 10) * 0.16;
        armRRz = -1.35 - Math.sin(t * 10) * 0.16;
        armLRx = -0.25;
        armRRx = -0.25;
      } else if (this.state === 'speaking') {
        armLRz = 0.25 + Math.cos(t * 5.2) * 0.16;
        armLRx = -0.32 + Math.sin(t * 6) * 0.12;
        armRRz = -0.20 - Math.sin(t * 5.2) * 0.14;
      } else if (this.state === 'thinking') {
        armLRz = 0.72;
        armLRx = -0.78;
      }
    }

    this.applyArmOffset(rig.armL, rig.baseArmLQuat, armLRx, armLRy, armLRz, 0.14);
    this.applyArmOffset(rig.armR, rig.baseArmRQuat, armRRx, armRRy, armRRz, 0.12);

    this.renderer.render(this.scene, this.camera);
  }

  destroy() {
    this.destroyed = true;
    if (this.rafId) cancelAnimationFrame(this.rafId);
    if (this._resizeRaf) cancelAnimationFrame(this._resizeRaf);
    window.removeEventListener('pointermove', this._onPointerMove);
    this.canvas.removeEventListener('pointerdown', this._onPointerDown);
    window.removeEventListener('pointerup', this._onPointerUp);
    this.canvas.removeEventListener('dblclick', this._onDblClick);
    if (this._ro) this._ro.disconnect();
    if (this.rig) this.rig.dispose();
    if (this.envRT) this.envRT.dispose();
    if (this.renderer) this.renderer.dispose();
  }
}
