import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

/* ==========================================================================
   1. Shared Project Data (drives both 3D Orbital Panels & Read Mode Grid)
   ========================================================================== */

const PROJECTS = [
  {
    id: 'lotte',
    title: 'Lotte Global Log',
    kind: 'Shipping website',
    category: 'delivery',
    url: 'https://lottegloballog.com/',
    domain: 'lottegloballog.com',
    localPreview: 'previews/lotte.jpg',
    featured: true,
    stack: ['HTML', 'CSS', 'JavaScript'],
    summary:
      'Air, ocean, and road freight platform with shipment tracking entry points, clear service breakdowns, and quote requests.',
    mockHeadline: 'Ship anywhere. Track everything.',
  },
  {
    id: 'spenagro',
    title: 'Spenagro',
    kind: 'Agricultural website',
    category: 'brand',
    url: 'https://www.spenagro.com/',
    domain: 'spenagro.com',
    localPreview: 'previews/spenagro.jpg',
    featured: true,
    stack: ['HTML', 'CSS', 'JavaScript'],
    summary:
      'Agro produce showcase for local and global buyers, pairing a products section with a buyer waitlist for manufacturers and importers.',
    mockHeadline: 'Naturally better agro products.',
  },
  {
    id: 'genlabs',
    title: 'Genlabs',
    kind: 'Pharmaceutical store',
    category: 'commerce',
    url: 'http://genlabs.tr/',
    domain: 'genlabs.tr',
    featured: false,
    stack: ['HTML', 'CSS', 'JS', 'PHP'],
    summary:
      'Online store where customers browse pharmaceutical products smoothly from phone or desktop with clear product pages.',
    mockHeadline: 'Pharmaceutical catalog & ordering.',
  },
  {
    id: 'jekwu',
    title: 'Jekwu’s Luxury Fashion',
    kind: 'Stock management system',
    category: 'commerce',
    url: 'https://jekwusluxuryfashion.com/',
    domain: 'jekwusluxuryfashion.com',
    featured: false,
    stack: ['JavaScript', 'PHP', 'Node.js'],
    summary:
      'Inventory and stock management system keeping product records organized in one place to save time and cut manual paperwork.',
    mockHeadline: 'Centralized stock & inventory.',
  },
  {
    id: 'carlos',
    title: 'Carlos Delivery Express',
    kind: 'Gift delivery website',
    category: 'delivery',
    url: 'https://carlosdeliveryexpress.com/',
    domain: 'carlosdeliveryexpress.com',
    featured: false,
    stack: ['HTML', 'CSS', 'JavaScript'],
    summary:
      'Gift delivery service website designed to present delivery options clearly and help customers get in touch on any screen.',
    mockHeadline: 'Fast gift delivery & booking.',
  },
  {
    id: 'dacqjudge',
    title: 'Dacq Judge',
    kind: 'Celebrity portfolio',
    category: 'brand',
    url: 'http://dacqjudge.com/',
    domain: 'dacqjudge.com',
    featured: false,
    stack: ['HTML', 'CSS', 'JavaScript'],
    summary:
      'Personal brand portfolio presenting a public personality, their story, and their featured work in one place.',
    mockHeadline: 'Official profile, story & work.',
  },
];

function bindPreviewImage(img, project) {
  if (project.localPreview) {
    img.src = project.localPreview;
    img.addEventListener('error', () => img.remove(), { once: true });
  } else {
    img.style.opacity = '0';
    img.style.transition = 'opacity 280ms ease, transform 340ms cubic-bezier(0.22, 1, 0.36, 1)';
    img.src = `https://image.thum.io/get/wait/8/width/900/crop/540/noanimate/${project.url}`;
    img.addEventListener(
      'load',
      () => {
        if (img.naturalWidth > 200) img.style.opacity = '1';
        else img.remove();
      },
      { once: true }
    );
    img.addEventListener('error', () => img.remove(), { once: true });
  }
}

// 1A. Build 3D Orbital Project Panels
const stage = document.getElementById('orbit-stage');
const contactPanel = document.getElementById('contact');

PROJECTS.forEach((p, idx) => {
  const el = document.createElement('section');
  el.className = 'orbit-panel';
  if (idx === 0) el.id = 'work';
  el.dataset.label = p.title;
  el.dataset.group = 'work';
  el.dataset.cam = idx % 2 === 0 ? 'projectA' : 'projectB';

  const stackHtml = p.stack.map((s) => `<span class="mono-tag">${s}</span>`).join('');
  el.innerHTML = `
    <div class="project-head">
      <h2>${p.title}</h2>
      <span class="project-badge">${p.kind}</span>
    </div>
    <div class="project-frame">
      <div class="frame-bar">
        <span class="frame-dots" aria-hidden="true"><span></span><span></span><span></span></span>
        <span class="frame-url">${p.domain}</span>
        <span class="mono-tag">Live</span>
      </div>
      <div class="frame-media">
        <div class="mock-ui" aria-hidden="true">
          <div class="mock-ui-top">
            <span>${p.title}</span>
            <span class="mono-tag">${p.domain}</span>
          </div>
          <div>
            <div class="mock-ui-headline">${p.mockHeadline}</div>
            <div class="mock-ui-sub">${p.kind}</div>
          </div>
        </div>
        <img alt="Preview of ${p.title}" loading="lazy" decoding="async">
      </div>
    </div>
    <p>${p.summary}</p>
    <div class="project-foot">
      <div style="display:flex;gap:8px;flex-wrap:wrap;">${stackHtml}</div>
      <a class="btn btn-primary btn-sm" href="${p.url}" target="_blank" rel="noopener">
        Visit site
        <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M4.5 11.5L11.5 4.5M6 4.5H11.5V10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </a>
    </div>
  `;
  bindPreviewImage(el.querySelector('img'), p);
  stage.insertBefore(el, contactPanel);
});

// 1B. Build Read Mode Editorial Project Cards + Category Filter
const readFeaturedEl = document.getElementById('read-work-featured');
const readGridEl = document.getElementById('read-work-grid');
const readProjectCards = [];

PROJECTS.forEach((p) => {
  const card = document.createElement('article');
  card.className = 'read-project-panel';
  card.dataset.category = p.category;

  const stackHtml = p.stack.map((s) => `<span class="mono-tag">${s}</span>`).join('');
  card.innerHTML = `
    <div class="frame-bar">
      <span class="frame-dots" aria-hidden="true"><span></span><span></span><span></span></span>
      <span class="frame-url">${p.domain}</span>
      <span class="mono-tag">${p.featured ? 'Featured' : 'Live'}</span>
    </div>
    <div class="frame-media">
      <div class="mock-ui" aria-hidden="true">
        <div class="mock-ui-top">
          <span>${p.title}</span>
          <span class="mono-tag">${p.domain}</span>
        </div>
        <div>
          <div class="mock-ui-headline">${p.mockHeadline}</div>
          <div class="mock-ui-sub">${p.kind}</div>
        </div>
      </div>
      <img alt="Interface preview of ${p.title}" loading="lazy" decoding="async">
    </div>
    <div class="read-project-body">
      <div class="project-head">
        <h3>${p.title}</h3>
        <span class="project-badge">${p.kind}</span>
      </div>
      <p class="read-project-desc">${p.summary}</p>
      <div class="project-foot" style="margin-top:auto;">
        <div style="display:flex;gap:10px;flex-wrap:wrap;">${stackHtml}</div>
        <a class="project-link" href="${p.url}" target="_blank" rel="noopener">
          Visit site
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M4.5 11.5L11.5 4.5M6 4.5H11.5V10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </a>
      </div>
    </div>
  `;
  bindPreviewImage(card.querySelector('img'), p);
  readProjectCards.push(card);
  (p.featured ? readFeaturedEl : readGridEl).appendChild(card);
});

const filterTabs = [...document.querySelectorAll('.filter-tab')];
filterTabs.forEach((btn) => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter;
    filterTabs.forEach((b) => {
      const active = b === btn;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', String(active));
    });
    readProjectCards.forEach((card) => {
      card.hidden = !(filter === 'all' || card.dataset.category === filter);
    });
  });
});

/* ==========================================================================
   2. Dual-Mode Controller (3D Default <-> Read Editorial Mode)
   ========================================================================== */

let activeMode = '3d'; // default look is 3D orbital design
const canvas = document.getElementById('stage-canvas');
const readView = document.getElementById('read-view');
const readViewport = document.getElementById('read-stage-viewport');
const modeButtons = [...document.querySelectorAll('[data-set-mode]')];

// Live FLIP + Three.js camera zoom morph state
let modeMorph = null; // { fromMode, toMode, startTime, duration, startRect, endRect, startR, endR, revealed }
const MORPH_DURATION_MS = 680;

function easeInOutQuart(t) {
  return t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
}

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

const panels = [...stage.querySelectorAll('.orbit-panel')];
const totalStations = panels.length;
const scrollTrack = document.getElementById('scroll-track');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function updateTrackHeight() {
  scrollTrack.style.height = `${totalStations * 115}vh`;
}
updateTrackHeight();

// Read mode 3D studio state
const READ_PRESETS = {
  full: { y: 0.88, z: 3.45, rotY: 0.12 },
  portrait: { y: 1.42, z: 1.55, rotY: 0.08 },
  angle: { y: 1.02, z: 2.75, rotY: -0.62 },
};
let readTargetCamY = READ_PRESETS.full.y;
let readTargetCamZ = READ_PRESETS.full.z;
let readTargetRotY = READ_PRESETS.full.rotY;
let readAutoOrbit = !reducedMotion.matches;

const readPresetBtns = [...document.querySelectorAll('[data-read-preset]')];
const readOrbitToggle = document.getElementById('read-orbit-toggle');
const readAngleReadout = document.getElementById('read-stage-angle');

if (!readAutoOrbit && readOrbitToggle) {
  readOrbitToggle.classList.remove('is-active');
  readOrbitToggle.setAttribute('aria-pressed', 'false');
}

readPresetBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const preset = READ_PRESETS[btn.dataset.readPreset];
    if (!preset) return;
    readPresetBtns.forEach((b) => {
      const active = b === btn;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', String(active));
    });
    readTargetCamY = preset.y;
    readTargetCamZ = preset.z;
    if (!readAutoOrbit) readTargetRotY = preset.rotY;
  });
});

if (readOrbitToggle) {
  readOrbitToggle.addEventListener('click', () => {
    readAutoOrbit = !readAutoOrbit;
    readOrbitToggle.classList.toggle('is-active', readAutoOrbit);
    readOrbitToggle.setAttribute('aria-pressed', String(readAutoOrbit));
  });
}

function finalizeMorph() {
  if (!modeMorph) return;
  const targetMode = modeMorph.toMode;
  modeMorph = null;

  canvas.classList.remove('is-morphing');
  canvas.style.left = '';
  canvas.style.top = '';
  canvas.style.width = '';
  canvas.style.height = '';
  canvas.style.borderRadius = '';
  canvas.style.border = '';
  canvas.style.background = '';

  readView.classList.remove('is-entering');
  document.body.classList.remove('orbit-entering');

  if (targetMode === 'read') {
    readViewport.appendChild(canvas);
  } else {
    document.body.prepend(canvas);
  }

  resizeThree();
  if (targetMode === '3d') {
    requestAnimationFrame(() => updateDock(Math.max(0, activeRounded)));
  }
}

function setMode(nextMode) {
  if (nextMode !== '3d' && nextMode !== 'read') return;
  if (nextMode === activeMode && !modeMorph) return;

  // Capture current visual rect of the live 3D canvas BEFORE switching DOM layout
  const prevMode = activeMode;
  const currentRectRaw = canvas.getBoundingClientRect();
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const offscreen =
    currentRectRaw.width < 40 ||
    currentRectRaw.bottom < 40 ||
    currentRectRaw.top > vh - 40;

  const startRect =
    prevMode === '3d' && !modeMorph
      ? { left: 0, top: 0, width: vw, height: vh }
      : offscreen
        ? {
            left: vw > 1024 ? vw * 0.52 : vw * 0.08,
            top: 120,
            width: vw > 1024 ? Math.min(520, vw * 0.42) : vw * 0.84,
            height: Math.min(480, vh * 0.56),
          }
        : {
            left: currentRectRaw.left,
            top: currentRectRaw.top,
            width: currentRectRaw.width,
            height: currentRectRaw.height,
          };

  // Close mobile nav if open
  const mobileNav = document.getElementById('mobile-nav');
  const menuToggle = document.getElementById('menu-toggle');
  if (mobileNav && !mobileNav.hidden) {
    mobileNav.hidden = true;
    if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
  }

  activeMode = nextMode;
  document.body.dataset.mode = activeMode;

  modeButtons.forEach((btn) => {
    const isMatch = btn.dataset.setMode === activeMode;
    btn.classList.toggle('is-active', isMatch);
    btn.setAttribute('aria-pressed', String(isMatch));
  });

  // Instant switch for users who prefer reduced motion
  if (reducedMotion.matches) {
    modeMorph = null;
    canvas.classList.remove('is-morphing');
    canvas.style.left = canvas.style.top = canvas.style.width = canvas.style.height = canvas.style.borderRadius = '';
    readView.classList.remove('is-entering');
    document.body.classList.remove('orbit-entering');
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (activeMode === 'read') {
      readViewport.appendChild(canvas);
    } else {
      document.body.prepend(canvas);
      current = 0;
      activeRounded = -1;
    }
    resizeThree();
    if (activeMode === '3d') requestAnimationFrame(() => updateDock(0));
    return;
  }

  // Lift live canvas to fixed morph layer before scrolling/measuring destination
  document.body.prepend(canvas);
  canvas.classList.add('is-morphing');
  window.scrollTo({ top: 0, behavior: 'auto' });

  let endRect;
  let startR = 0;
  let endR = 0;

  if (activeMode === 'read') {
    readView.classList.add('is-entering');
    document.body.classList.remove('orbit-entering');
    // Start smoothly from the figure's current yaw and face forward as it docks into Read mode
    smoothReadRotY = stageGroup ? stageGroup.rotation.y : READ_PRESETS.full.rotY;
    readTargetRotY = READ_PRESETS.full.rotY;
    // Force layout read of destination #read-stage-viewport at scrollY = 0
    const dst = readViewport.getBoundingClientRect();
    endRect = { left: dst.left, top: dst.top, width: dst.width, height: dst.height };
    startR = 0;
    endR = 12;
  } else {
    readView.classList.remove('is-entering');
    document.body.classList.add('orbit-entering');
    current = 0;
    activeRounded = -1;
    endRect = { left: 0, top: 0, width: vw, height: vh };
    startR = 12;
    endR = 0;
  }

  // Pin initial frame immediately to avoid any 1-frame jump
  canvas.style.left = `${startRect.left}px`;
  canvas.style.top = `${startRect.top}px`;
  canvas.style.width = `${startRect.width}px`;
  canvas.style.height = `${startRect.height}px`;
  canvas.style.borderRadius = `${startR}px`;
  canvas.style.background =
    'radial-gradient(60% 55% at 50% 42%, rgba(94, 106, 210, 0.14) 0%, rgba(1, 1, 2, 0.92) 72%)';

  modeMorph = {
    fromMode: prevMode,
    toMode: activeMode,
    startTime: performance.now(),
    duration: MORPH_DURATION_MS,
    startRect,
    endRect,
    startR,
    endR,
    revealed: false,
  };
}

modeButtons.forEach((btn) => {
  btn.addEventListener('click', () => setMode(btn.dataset.setMode));
});

document.getElementById('brand-home').addEventListener('click', () => {
  if (activeMode === '3d') scrollToStation(0);
  else window.scrollTo({ top: 0, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
});

/* ==========================================================================
   3. 3D Orbital Navigation, Rail & Dock Controls
   ========================================================================== */

const railEl = document.getElementById('orbit-rail');
const railDots = panels.map((panel, i) => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'rail-dot';
  btn.setAttribute('aria-label', `Orbit to ${panel.dataset.label}`);
  btn.innerHTML = `<span class="rail-label">${panel.dataset.label}</span><span class="rail-bar"></span>`;
  btn.addEventListener('click', () => scrollToStation(i));
  railEl.appendChild(btn);
  return btn;
});

function scrollToStation(index) {
  if (activeMode !== '3d') return;
  const clamped = Math.max(0, Math.min(totalStations - 1, index));
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const top = (clamped / (totalStations - 1)) * maxScroll;
  window.scrollTo({ top, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
}

document.querySelectorAll('[data-jump]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const id = btn.dataset.jump;
    const idx = panels.findIndex((p) => p.id === id);
    if (idx !== -1) scrollToStation(idx);
  });
});

let current = 0;
let activeRounded = -1;

document.getElementById('prev-station').addEventListener('click', () => {
  scrollToStation(Math.round(current) - 1);
});

document.getElementById('next-station').addEventListener('click', () => {
  scrollToStation(Math.round(current) + 1);
});

window.addEventListener('keydown', (e) => {
  if (activeMode !== '3d') return;
  const tag = document.activeElement?.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
  if (e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === 'PageDown') {
    e.preventDefault();
    scrollToStation(Math.round(current) + 1);
  } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft' || e.key === 'PageUp') {
    e.preventDefault();
    scrollToStation(Math.round(current) - 1);
  }
});

const hudIndex = document.getElementById('hud-index');
const hudStation = document.getElementById('hud-station');
const hudAngle = document.getElementById('hud-angle');
const dockTabs = [...document.querySelectorAll('.dock-tab')];
const dockPill = document.getElementById('dock-pill');

function updateDock(stationIndex) {
  const group = panels[stationIndex]?.dataset.group || 'home';
  let activeTab = dockTabs[0];
  dockTabs.forEach((tab) => {
    const isMatch = tab.dataset.group === group;
    tab.classList.toggle('is-active', isMatch);
    if (isMatch) activeTab = tab;
  });
  if (activeTab && activeTab.offsetWidth > 0) {
    dockPill.style.width = `${activeTab.offsetWidth}px`;
    dockPill.style.transform = `translateX(${activeTab.offsetLeft}px)`;
  }
}

/* ==========================================================================
   4. Clean Rim-Lit Three.js Studio Scene (No Center/Waist Rings!)
   ========================================================================== */

const loader = document.getElementById('stage-loader');
const loaderFill = document.getElementById('loader-fill');
const loaderText = document.getElementById('loader-text');
const fallback = document.getElementById('stage-fallback');

let renderer, scene, camera, stageGroup, plinthGroup, orbitLight, figure, starField;
let stationNodes = [];
let manualSpinOffset = 0;
let manualSpinVel = 0;
let isDragging = false;
let lastPointerX = 0;
let pointerNX = 0;
let pointerNY = 0;

function initThree() {
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
  } catch {
    loader.classList.add('is-hidden');
    fallback.hidden = false;
    return;
  }

  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.14;

  scene = new THREE.Scene();

  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.28;

  camera = new THREE.PerspectiveCamera(32, window.innerWidth / window.innerHeight, 0.1, 40);

  // 3-point obsidian architectural studio lighting
  scene.add(new THREE.HemisphereLight(0xdce3ff, 0x10111a, 0.65));

  const keyLight = new THREE.DirectionalLight(0xfff6ea, 1.9);
  keyLight.position.set(2.3, 2.9, 3.2);
  scene.add(keyLight);

  const rimLeft = new THREE.DirectionalLight(0x828fff, 2.5);
  rimLeft.position.set(-2.6, 2.2, -2.1);
  scene.add(rimLeft);

  const rimRight = new THREE.DirectionalLight(0x5e6ad2, 1.55);
  rimRight.position.set(2.5, 1.8, -2.4);
  scene.add(rimRight);

  const fillLight = new THREE.PointLight(0xd0d6e0, 0.65, 8);
  fillLight.position.set(-1.3, 0.9, 2.3);
  scene.add(fillLight);

  // Subtle orbiting light synced to revolving cards in 3D mode
  orbitLight = new THREE.PointLight(0x828fff, 2.1, 5.5);
  orbitLight.position.set(-1.4, 1.15, 0.4);
  scene.add(orbitLight);

  stageGroup = new THREE.Group();
  scene.add(stageGroup);

  // Floor-level obsidian plinth under shoes only — zero rings across body/center
  plinthGroup = new THREE.Group();
  scene.add(plinthGroup);

  const plinth = new THREE.Mesh(
    new THREE.CylinderGeometry(0.66, 0.72, 0.036, 72),
    new THREE.MeshStandardMaterial({ color: 0x0b0c10, roughness: 0.24, metalness: 0.7 })
  );
  plinth.position.y = -0.018;
  plinthGroup.add(plinth);

  const innerRing = new THREE.Mesh(
    new THREE.RingGeometry(0.665, 0.68, 96),
    new THREE.MeshBasicMaterial({ color: 0x5e6ad2, transparent: true, opacity: 0.55, side: THREE.DoubleSide })
  );
  innerRing.rotation.x = -Math.PI / 2;
  innerRing.position.y = 0.002;
  plinthGroup.add(innerRing);

  const outerTrack = new THREE.Mesh(
    new THREE.RingGeometry(1.04, 1.048, 128),
    new THREE.MeshBasicMaterial({ color: 0x34343a, transparent: true, opacity: 0.78, side: THREE.DoubleSide })
  );
  outerTrack.rotation.x = -Math.PI / 2;
  outerTrack.position.y = 0.001;
  plinthGroup.add(outerTrack);

  // 12 subtle floor-level station nodes around the plinth perimeter
  const nodeGeo = new THREE.SphereGeometry(0.02, 14, 14);
  for (let i = 0; i < totalStations; i++) {
    const theta = (i / totalStations) * Math.PI * 2;
    const mesh = new THREE.Mesh(nodeGeo, new THREE.MeshBasicMaterial({ color: 0x3e3e44 }));
    mesh.position.set(Math.sin(theta) * 1.044, 0.016, Math.cos(theta) * 1.044);
    plinthGroup.add(mesh);
    stationNodes.push(mesh);
  }

  // Deep spatial WebGL starfield
  const starCount = 260;
  const starPos = new Float32Array(starCount * 3);
  const starCol = new Float32Array(starCount * 3);
  const cWhite = new THREE.Color(0xe6e8f2);
  const cAccent = new THREE.Color(0x828fff);

  for (let i = 0; i < starCount; i++) {
    const r = 2.6 + Math.random() * 7.2;
    const a = Math.random() * Math.PI * 2;
    starPos[i * 3] = Math.cos(a) * r;
    starPos[i * 3 + 1] = -1.0 + Math.random() * 4.5;
    starPos[i * 3 + 2] = Math.sin(a) * r - 1.5;
    const c = i % 5 === 0 ? cAccent : cWhite;
    starCol[i * 3] = c.r;
    starCol[i * 3 + 1] = c.g;
    starCol[i * 3 + 2] = c.b;
  }

  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  starGeo.setAttribute('color', new THREE.BufferAttribute(starCol, 3));
  starField = new THREE.Points(
    starGeo,
    new THREE.PointsMaterial({
      size: 0.026,
      vertexColors: true,
      transparent: true,
      opacity: 0.52,
      sizeAttenuation: true,
    })
  );
  scene.add(starField);

  // Load model.glb + model.jpg once for both modes
  const tex = new THREE.TextureLoader().load('model.jpg');
  tex.flipY = false;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());

  new GLTFLoader().load(
    'model.glb',
    (gltf) => {
      figure = gltf.scene;
      const mat = new THREE.MeshStandardMaterial({
        map: tex,
        emissiveMap: tex,
        emissive: new THREE.Color(0xffffff),
        emissiveIntensity: 0.24,
        roughness: 0.66,
        metalness: 0.06,
        side: THREE.DoubleSide,
      });
      figure.traverse((o) => {
        if (o.isMesh) o.material = mat;
      });
      stageGroup.add(figure);
      loaderFill.style.width = '100%';
      loader.classList.add('is-hidden');
    },
    (xhr) => {
      if (xhr.total) {
        const pct = Math.min(96, Math.round((xhr.loaded / xhr.total) * 100));
        loaderFill.style.width = `${pct}%`;
        loaderText.textContent = `Loading 3D figure… ${pct}%`;
      }
    },
    () => {
      loader.classList.add('is-hidden');
      fallback.hidden = false;
    }
  );

  // 360° drag directly on canvas (works in both 3D mode & Read mode)
  canvas.addEventListener('pointerdown', (e) => {
    isDragging = true;
    lastPointerX = e.clientX;
    manualSpinVel = 0;
    canvas.classList.add('is-dragging');
    canvas.setPointerCapture(e.pointerId);
  });

  window.addEventListener('pointermove', (e) => {
    if (activeMode === 'read') {
      const rect = readViewport.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        pointerNX = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width - 0.5) * 2));
        pointerNY = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height - 0.5) * 2));
      }
    } else {
      pointerNX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      pointerNY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    }

    if (!isDragging) return;
    const dx = e.clientX - lastPointerX;
    lastPointerX = e.clientX;
    if (activeMode === 'read') {
      readTargetRotY += dx * 0.01;
    } else {
      manualSpinOffset += dx * 0.0095;
      manualSpinVel = dx * 0.0095;
    }
  });

  const endDrag = () => {
    isDragging = false;
    canvas.classList.remove('is-dragging');
  };
  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', endDrag);

  const ro = new ResizeObserver(resizeThree);
  ro.observe(readViewport);
  resizeThree();
}

function resizeThree() {
  if (!renderer || !camera || modeMorph) return;
  let w, h;
  if (activeMode === 'read') {
    w = readViewport.clientWidth || 1;
    h = readViewport.clientHeight || 1;
  } else {
    w = window.innerWidth;
    h = window.innerHeight;
  }
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}

function stepModeMorph(now) {
  if (!modeMorph) return { zoomOffsetZ: 0, zoomOffsetY: 0, spinFlourish: 0 };

  const rawT = Math.min(1, (now - modeMorph.startTime) / modeMorph.duration);
  const k = easeInOutQuart(rawT);

  // If going to Read mode, track destination rect live (handles subtle scrollbar/font shifts)
  if (modeMorph.toMode === 'read') {
    const liveDst = readViewport.getBoundingClientRect();
    if (liveDst.width > 40) {
      modeMorph.endRect = { left: liveDst.left, top: liveDst.top, width: liveDst.width, height: liveDst.height };
    }
    if (!modeMorph.revealed && rawT >= 0.22) {
      modeMorph.revealed = true;
      readView.classList.remove('is-entering');
    }
  } else {
    modeMorph.endRect = { left: 0, top: 0, width: window.innerWidth, height: window.innerHeight };
    if (!modeMorph.revealed && rawT >= 0.48) {
      modeMorph.revealed = true;
      document.body.classList.remove('orbit-entering');
    }
  }

  const s = modeMorph.startRect;
  const e = modeMorph.endRect;
  const left = s.left + (e.left - s.left) * k;
  const top = s.top + (e.top - s.top) * k;
  const width = Math.max(1, s.width + (e.width - s.width) * k);
  const height = Math.max(1, s.height + (e.height - s.height) * k);
  const radius = modeMorph.startR + (modeMorph.endR - modeMorph.startR) * k;

  canvas.style.left = `${left}px`;
  canvas.style.top = `${top}px`;
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  canvas.style.borderRadius = `${radius.toFixed(1)}px`;

  // Update WebGL viewport & aspect continuously every frame so the 3D figure NEVER stretches
  if (renderer && camera) {
    renderer.setSize(Math.round(width), Math.round(height), false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }

  // Tactile camera zoom motion:
  //   - 3D -> Read: dynamic zoom-in punch as the figure docks into the side studio frame
  //   - Read -> 3D: pulls out smoothly from close-in to monumental full-body center stage
  const arc = Math.sin(rawT * Math.PI);
  const zoomOffsetZ =
    modeMorph.toMode === 'read'
      ? -0.75 * arc
      : -0.95 * (1 - easeOutCubic(rawT));
  const zoomOffsetY =
    modeMorph.toMode === 'read'
      ? 0.14 * arc
      : 0.18 * (1 - easeOutCubic(rawT));
  const spinFlourish =
    (modeMorph.toMode === 'read' ? 1 : -1) * 0.42 * arc;

  if (rawT >= 1) {
    finalizeMorph();
  }

  return { zoomOffsetZ, zoomOffsetY, spinFlourish };
}

/* ==========================================================================
   5. Synchronized Animation Loop (3D Orbital Mode + Read Studio Mode)
   ========================================================================== */

const CAM_PRESETS = {
  hero: [0.88, 3.55],
  medium: [1.12, 2.65],
  low: [0.82, 3.35],
  angle: [1.02, 3.05],
  wide: [0.9, 3.7],
  projectA: [0.94, 3.4],
  projectB: [1.16, 2.75],
  portrait: [1.38, 1.85],
};

let smoothCamY = 0.88;
let smoothCamZ = 3.55;
let smoothReadRotY = READ_PRESETS.full.rotY;

function updateOrbitPanels() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const mobile = w <= 960;

  panels.forEach((el, i) => {
    const delta = i - current;
    const dist = Math.abs(delta);

    if (mobile) {
      const angle = delta * Math.PI;
      const side = Math.sin(angle);
      const depth = Math.cos(angle);
      const tx = side * w * 0.58;
      const ty = (1 - depth) * 14;
      const scale = 0.72 + 0.28 * ((depth + 1) * 0.5);
      const rotY = -side * 34;

      let opacity = 0;
      if (delta < 0) {
        const t = Math.max(0, 1 + delta / 0.52);
        opacity = t * t;
      } else if (delta <= 1.1) {
        opacity = Math.max(0, 1 - delta * 0.85);
      }

      el.style.transform = `perspective(1100px) translate3d(${tx}px, ${ty}px, 0) scale(${scale}) rotateY(${rotY}deg)`;
      el.style.zIndex = depth >= 0 ? '4' : '1';
      el.style.opacity = String(opacity);
      el.style.filter = dist > 0.22 ? `blur(${Math.min(5, (dist - 0.22) * 5.5).toFixed(1)}px)` : 'none';
      el.style.visibility = opacity > 0.01 ? 'visible' : 'hidden';
      el.classList.toggle('is-front', dist < 0.28);
      el.inert = dist > 0.35;
      return;
    }

    const restAngle = -Math.PI * 0.455;
    const angle = restAngle + delta * Math.PI;
    const side = Math.sin(angle);
    const depth = Math.cos(angle);

    const radiusX = Math.min(w * 0.325, 465);
    const tx = side * radiusX;
    const ty = delta * h * 0.16;

    const perspScale = 1 / (1 - depth * 0.22);
    const scale = Math.max(0.64, Math.min(1.12, perspScale * (dist < 0.15 ? 1 : 0.96)));
    const rotY = -side * (12 + (1 - Math.max(0, 1 - dist)) * 16);

    el.style.transform = `translateY(-50%) perspective(1400px) translate3d(${tx}px, ${ty}px, 0) scale(${scale}) rotateY(${rotY}deg)`;
    el.style.zIndex = depth >= 0 ? '4' : '1';

    let opacity = 0;
    if (delta < 0) {
      const t = Math.max(0, 1 + delta / 0.55);
      opacity = t * t;
    } else if (delta <= 1.0) {
      opacity = 1 - delta * 0.58;
    } else if (delta < 1.28) {
      opacity = 0.42 * (1 - (delta - 1.0) / 0.28);
    }

    el.style.opacity = String(Math.max(0, Math.min(1, opacity)));

    const blurPx = dist < 0.12 ? 0 : depth < 0 ? Math.min(5.5, 1.8 + Math.abs(depth) * 3.6) : Math.min(2.2, (dist - 0.12) * 2.4);
    el.style.filter = blurPx > 0.1 ? `blur(${blurPx.toFixed(1)}px)` : 'none';

    el.style.visibility = opacity > 0.01 ? 'visible' : 'hidden';
    el.classList.toggle('is-front', dist < 0.28);
    el.inert = dist > 0.35;
  });
}

function updateThreeScene(dt, now, morphCam) {
  if (!renderer || !scene || !camera) return;

  const motionScale = reducedMotion.matches ? 0 : 1;
  const ease = 1 - Math.exp(-dt * 7);

  if (activeMode === 'read') {
    if (readAutoOrbit && !isDragging) {
      readTargetRotY += dt * 0.28;
    }
    smoothReadRotY += (readTargetRotY - smoothReadRotY) * ease;
    smoothCamY += (readTargetCamY - smoothCamY) * ease;
    smoothCamZ += (readTargetCamZ - smoothCamZ) * ease;

    stageGroup.rotation.y = smoothReadRotY + morphCam.spinFlourish;
    plinthGroup.rotation.y = smoothReadRotY + morphCam.spinFlourish;
    orbitLight.intensity = 1.2;
    orbitLight.position.set(-1.5, 1.4, -1.6);
    starField.rotation.y += dt * 0.025 * motionScale;

    stationNodes.forEach((n) => {
      n.material.color.setHex(0x34343a);
      n.scale.set(1, 1, 1);
    });

    const px = motionScale && !modeMorph ? pointerNX * 0.11 : 0;
    const py = motionScale && !modeMorph ? -pointerNY * 0.05 : 0;
    const camY = smoothCamY + morphCam.zoomOffsetY;
    const camZ = Math.max(1.25, smoothCamZ + morphCam.zoomOffsetZ);
    camera.position.set(px, camY + py, camZ);
    camera.lookAt(0, camY - 0.02, 0);

    if (readAngleReadout) {
      const deg = (((Math.round((smoothReadRotY * 180) / Math.PI) % 360) + 360) % 360);
      readAngleReadout.textContent = `${String(deg).padStart(3, '0')}°`;
    }

    renderer.render(scene, camera);
    return;
  }

  // 3D Orbital Mode
  const mobile = window.innerWidth <= 960;
  const idxA = Math.max(0, Math.min(totalStations - 1, Math.floor(current)));
  const idxB = Math.max(0, Math.min(totalStations - 1, idxA + 1));
  const mix = current - idxA;

  const presetA = CAM_PRESETS[panels[idxA].dataset.cam] || CAM_PRESETS.hero;
  const presetB = CAM_PRESETS[panels[idxB].dataset.cam] || CAM_PRESETS.hero;

  const baseY = presetA[0] + (presetB[0] - presetA[0]) * mix;
  const baseZ = presetA[1] + (presetB[1] - presetA[1]) * mix;

  const portraitRatio = Math.max(0, Math.min(1, (2.2 - baseZ) / 0.5));
  const targetY = mobile ? (0.96 * (1 - portraitRatio) + 1.18 * portraitRatio) : baseY;
  const targetZ = mobile ? Math.max(baseZ * 1.24, portraitRatio > 0.5 ? 2.65 : 4.25) : baseZ;

  smoothCamY += (targetY - smoothCamY) * ease;
  smoothCamZ += (targetZ - smoothCamZ) * ease;

  if (!isDragging && Math.abs(manualSpinVel) > 0.0001) {
    manualSpinOffset += manualSpinVel;
    manualSpinVel *= Math.exp(-dt * 5.5);
  }

  plinthGroup.rotation.y = (current / totalStations) * Math.PI * 2 + manualSpinOffset + morphCam.spinFlourish;
  const expressiveYaw = Math.sin(current * Math.PI * 0.5) * 0.34 - (mobile ? 0 : 0.14);
  stageGroup.rotation.y = expressiveYaw + manualSpinOffset + morphCam.spinFlourish;

  orbitLight.intensity = 2.1;
  const lightAngle = -Math.PI * 0.455 - (current % 1) * Math.PI;
  orbitLight.position.set(
    Math.sin(lightAngle) * 1.65,
    1.18 + Math.sin(current * Math.PI) * 0.18,
    Math.cos(lightAngle) * 1.65
  );

  const nearest = Math.round(current);
  stationNodes.forEach((node, i) => {
    const isActive = i === nearest;
    node.material.color.setHex(isActive ? 0x828fff : 0x34343a);
    const s = isActive ? 1.5 : 1;
    node.scale.set(s, s, s);
  });

  starField.rotation.y = -current * 0.32 + now * 0.00003 * motionScale;

  const px = motionScale && !modeMorph ? pointerNX * 0.1 : 0;
  const py = motionScale && !modeMorph ? -pointerNY * 0.05 : 0;
  const camY = smoothCamY + morphCam.zoomOffsetY;
  const camZ = Math.max(1.4, smoothCamZ + morphCam.zoomOffsetZ);

  camera.position.set(px, camY + py, camZ);
  camera.lookAt(0, camY - (mobile ? 0.04 : 0.01), 0);

  renderer.render(scene, camera);
}

let lastFrame = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - lastFrame) / 1000);
  lastFrame = now;

  const morphCam = stepModeMorph(now);

  if (activeMode === '3d') {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const target = (window.scrollY / maxScroll) * (totalStations - 1);

    current += (target - current) * (reducedMotion.matches ? 1 : 1 - Math.exp(-dt * 8.5));
    if (Math.abs(target - current) < 0.0004) current = target;

    updateOrbitPanels();

    const deg = Math.round(((current / Math.max(1, totalStations - 1)) * 330 + manualSpinOffset * (180 / Math.PI)) % 360);
    const normDeg = ((deg % 360) + 360) % 360;
    hudAngle.textContent = `${String(normDeg).padStart(3, '0')}°`;

    const rounded = Math.max(0, Math.min(totalStations - 1, Math.round(current)));
    if (rounded !== activeRounded) {
      activeRounded = rounded;
      hudIndex.textContent = `${String(rounded + 1).padStart(2, '0')} / ${totalStations}`;
      hudStation.textContent = panels[rounded].dataset.label;
      railDots.forEach((d, idx) => d.classList.toggle('is-active', idx === rounded));
      updateDock(rounded);
    }
  }

  updateThreeScene(dt, now, morphCam);
  requestAnimationFrame(frame);
}

/* ==========================================================================
   6. Shared Interactions (Mobile Menu, Copy Email, Forms, Footer Year)
   ========================================================================== */

const menuToggle = document.getElementById('menu-toggle');
const mobileNav = document.getElementById('mobile-nav');
if (menuToggle && mobileNav) {
  menuToggle.addEventListener('click', () => {
    const open = mobileNav.hidden;
    mobileNav.hidden = !open;
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });

  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileNav.hidden = true;
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open menu');
    });
  });

  window.matchMedia('(min-width: 769px)').addEventListener('change', (e) => {
    if (e.matches && !mobileNav.hidden) {
      mobileNav.hidden = true;
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open menu');
    }
  });
}

// Active nav highlighting in Read mode
const readNavLinks = [...document.querySelectorAll('.primary-nav a')];
const readSections = readNavLinks
  .map((a) => document.querySelector(a.getAttribute('href')))
  .filter(Boolean);

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      if (activeMode !== 'read') return;
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = `#${entry.target.id}`;
        readNavLinks.forEach((link) => {
          link.classList.toggle('is-current', link.getAttribute('href') === id);
        });
      });
    },
    { rootMargin: '-35% 0px -55% 0px' }
  );
  readSections.forEach((sec) => observer.observe(sec));
}

// Copy email buttons (works in both 3D & Read modes)
document.querySelectorAll('[data-copy]').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const value = btn.dataset.copy;
    try {
      await navigator.clipboard.writeText(value);
      btn.textContent = 'Copied';
      setTimeout(() => {
        btn.textContent = 'Copy';
      }, 2000);
    } catch {
      btn.textContent = value;
    }
  });
});

// Contact forms (works in both 3D & Read modes)
document.querySelectorAll('.js-contact-form').forEach((form) => {
  const status = form.querySelector('.form-status');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const type = String(data.get('type') || '').trim();
    const msg = String(data.get('msg') || '').trim();

    if (!name || !msg) {
      status.textContent = 'Enter your name and a brief message.';
      status.className = 'form-status is-error';
      return;
    }
    const subject = type ? `Portfolio inquiry (${type}) — ${name}` : `Portfolio message from ${name}`;
    const body = `Hi Okoye,\n\n${msg}\n\n— ${name}`;
    status.textContent = 'Opening your email app…';
    status.className = 'form-status';
    window.location.href = `mailto:okoyedindu@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
});

const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

window.addEventListener('resize', () => {
  updateTrackHeight();
  resizeThree();
  if (activeMode === '3d' && activeRounded >= 0) updateDock(activeRounded);
});

initThree();
requestAnimationFrame(frame);
