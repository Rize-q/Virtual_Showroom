/* ============================================================
   LUXE AUTO — main.js
   Interactive Virtual Car Showroom
   Three.js r128 | GLTF Models | Phong Shading Fallback
   ============================================================ */

"use strict";

// ─────────────────────────────────────────────────────────────
// DATA
// ─────────────────────────────────────────────────────────────
const CARS = [
  {
    id: 0,
    brand: "BMW",
    name: "M3 GTR E46",
    year: "2001",
    price: "Rp 15 Miliar",
    tag: "Sports Car",
    poly: 32480,
    vert: 16240,
    color: 0xe8e8e8,
    desc: "V8 Naturally Aspirated · 444 HP · 0-100 in 3.8s",
    // Path to the GLTF/GLB model. Replace with your own exported model.
    model: "models/2005_bmw_m3_e46_gtr_-_nfs_most_wanted.glb",
    scale: 1.0,
    bodyMeshNames: [], // isi manual di sini jika auto-detect salah
    // Technical specification data shown on the "Technical Specs" tab
    specs: {
        engine: "4.0L V8 Naturally Aspirated (BMW P60B40)",
        power: "444 HP @ 7,500 rpm",
        torque: "480 Nm @ 5,500 rpm",
        transmission: "6-speed Hewland Sequential Manual",
        drivetrain: "RWD",
        accel: "~3.8 s (0-100 km/h, est.)",
        topSpeed: "~295 km/h",
        weight: "1,120 kg",
        length: "4,613 mm",
        width: "1,900 mm",
        height: "1,318 mm",
        wheelbase: "2,731 mm",
        fuelEconomy: "N/A (Racing Spec)",
        tankCapacity: "90 L",
    },
  },
  {
    id: 1,
    brand: "MAZDA",
    name: "RX-7 Veilside Fortune FD3S",
    year: "1997",
    price: "Rp 19 Miliar",
    tag: "Supercar",
    poly: 38600,
    vert: 19300,
    color: 0xdb3a00,
    desc: "13B-REW Sequential Twin-Turbo · 280 HP · 0-100 in 4.9s",
    model: "models/1997_veilside_fortune_mazda_rx-7_fd_tokyo_drift.glb",
    scale: 1.0,
    bodyMeshNames: [],
    specs: {
        engine: "1.3L Twin-Rotor Wankel 13B-REW Sequential Twin-Turbo",
        power: "280 HP @ 6,500 rpm",
        torque: "294 Nm @ 5,000 rpm",
        transmission: "5-speed Manual (Close-Ratio)",
        drivetrain: "RWD (Torsen LSD)",
        accel: "4.9 s (0-100 km/h)",
        topSpeed: "~250 km/h",
        weight: "~1,300 kg",
        length: "4,285 mm",
        width: "~1,960 mm",
        height: "1,230 mm",
        wheelbase: "2,425 mm",
        fuelEconomy: "11.7 L/100km (combined)",
        tankCapacity: "70 L",
    },
  },
  {
    id: 2,
    brand: "DODGE",
    name: "Charger R/T",
    year: "1970",
    price: "Rp 3 Miliar",
    tag: "Muscle Car",
    poly: 41200,
    vert: 20600,
    color: 0x060606,
    desc: "V8 Naturally Aspirated · 375 HP · 0-100 in 6.0s",
    model: "models/1970_dodge_charger_rt_fast__furious.glb",
    scale: 1.0,
    bodyMeshNames: [], 
    specs: {
        engine: "7.2L V8 OHV Naturally Aspirated (440 Magnum)",
        power: "375 HP @ 4,600 rpm",
        torque: "651 Nm @ 3,200 rpm",
        transmission: "4-speed Manual (A833) / 3-speed TorqueFlite Auto",
        drivetrain: "RWD",
        accel: "~6.0 s (0-100 km/h)",
        topSpeed: "~210 km/h",
        weight: "1,765 kg",
        length: "5,296 mm",
        width: "1,946 mm",
        height: "1,346 mm",
        wheelbase: "2,972 mm",
        fuelEconomy: "~18.8 L/100km (combined)",
        tankCapacity: "76 L",
    },
  },
  {
    id: 3,
    brand: "NISSAN",
    name: "Skyline GTR R34 C-West",
    year: "1999",
    price: "Rp 15 Miliar",
    tag: "JDM Sports Car",
    poly: 29800,
    vert: 14900,
    color: 0xa8a8a8,
    desc: "Inline-6 Twin-Turbo · 280 HP · 0-100 in 4.8 s",
    model: "models/1999_nissan_skyline_gtr_r34_c-west__2f2f.glb",
    scale: 1.0,
    bodyMeshNames: [],
    specs: {
        engine: "2.6L Inline-6 Twin-Turbo DOHC (RB26DETT)",
        power: "280 HP @ 6,800 rpm (official) / 320+ HP actual",
        torque: "392 Nm @ 4,400 rpm",
        transmission: "6-speed Manual (Getrag)",
        drivetrain: "AWD (ATTESA E-TS Pro)",
        accel: "4.8 s (0-100 km/h)",
        topSpeed: "250 km/h (electronically limited)",
        weight: "1,560 kg",
        length: "4,600 mm",
        width: "1,785 mm",
        height: "1,360 mm",
        wheelbase: "2,665 mm",
        fuelEconomy: "~13.5 L/100km (combined)",
        tankCapacity: "65 L",
    },
  },
  {
    id: 4,
    brand: "ASTON MARTIN",
    name: "DBS GT Zagato",
    year: "2020",
    price: "Rp 44 Miliar",
    tag: "Grand Tourer",
    poly: 35600,
    vert: 17800,
    color: 0x1a6b3c,
    desc: "V12 Twin-Turbo · 760 HP · 0-100 in 3.2s",
    model: "models/2020_aston_martin_dbs_gt_zagato__www.vecarz.com.glb",
    scale: 1.0,
    bodyMeshNames: [],
    specs: {
        engine: "5.2L Twin-Turbo V12 DOHC (AM28)",
        power: "760 HP @ 6,500 rpm",
        torque: "900 Nm @ 1,800-5,000 rpm",
        transmission: "8-speed Automatic ZF (w/ Carbon Fibre Propshaft)",
        drivetrain: "RWD",
        accel: "3.2 s (0-100 km/h)",
        topSpeed: "340 km/h",
        weight: "~1,693 kg",
        length: "4,712 mm",
        width: "2,146 mm",
        height: "1,280 mm",
        wheelbase: "2,805 mm",
        fuelEconomy: "~15.7 L/100km (combined)",
        tankCapacity: "73 L",
    },
  },
];

const COLORS = [
  { hex: "#1a1a1a", name: "Obsidian", val: 0x1a1a1a },
  { hex: "#1b2a3b", name: "Midnight", val: 0x1b2a3b },
  { hex: "#f5c518", name: "Giallo", val: 0xf5c518 },
  { hex: "#c9a84c", name: "Bronze", val: 0xc9a84c },
  { hex: "#1a6b3c", name: "Verde", val: 0x1a6b3c },
  { hex: "#c0392b", name: "Rosso", val: 0xc0392b },
  { hex: "#db3a00", name: "Orange", val: 0xdb3a00 },
  { hex: "#a8a8a8", name: "Silver", val: 0xa8a8a8 },
  { hex: "#e8e8e8", name: "White", val: 0xe8e8e8 },
  { hex: "#060606", name: "Black", val: 0x060606 },
];

const PRESETS = {
  studio: {
    ambient: 0.35,
    key: 1.1,
    fill: 0.55,
    bg: 0x111111,
    lColor: 0xffffff,
  },
  sunset: {
    ambient: 0.2,
    key: 1.5,
    fill: 0.25,
    bg: 0x0d0604,
    lColor: 0xff8c42,
  },
  neon: { ambient: 0.1, key: 1.8, fill: 0.5, bg: 0x04040f, lColor: 0x00e5ff },
  dramatic: {
    ambient: 0.05,
    key: 2.2,
    fill: 0.08,
    bg: 0x080808,
    lColor: 0xffffff,
  },
};

// Human-readable labels for the specs table
const SPEC_LABELS = [
  ["engine", "Engine"],
  ["power", "Power Output"],
  ["torque", "Torque"],
  ["transmission", "Transmission"],
  ["drivetrain", "Drivetrain"],
  ["accel", "0-100 km/h"],
  ["topSpeed", "Top Speed"],
  ["weight", "Weight"],
  ["length", "Length"],
  ["width", "Width"],
  ["height", "Height"],
  ["wheelbase", "Wheelbase"],
  ["fuelEconomy", "Fuel Economy"],
  ["tankCapacity", "Tank Capacity"],
];

// ─────────────────────────────────────────────────────────────
// GLOBALS
// ─────────────────────────────────────────────────────────────
let scene, camera, renderer;
let carGroup, keyLight, fillLight, ambientLight;
let currentCar = CARS[0];
let autoRotate = false;
let viewMode = "solid";
let carMeshes = []; // recolorable body meshes detected from the loaded GLTF
let frameCount = 0,
  lastFPSTime = performance.now();
let currentLoadedModel = null; // currently loaded gltf.scene root
let gltfLoader = null;
let loadToken = 0; // guards against race conditions when switching cars quickly

// orbit state
let isDragging = false,
  lastMX = 0,
  lastMY = 0;
let sTheta = 0.3,
  sPhi = 0.5,
  sR = 10;

const canvas = document.getElementById("three-canvas");
const container = document.getElementById("main-view");

// ─────────────────────────────────────────────────────────────
// INIT THREE.JS
// ─────────────────────────────────────────────────────────────
function initThree() {
  /* Scene */
  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x111111);
  scene.fog = new THREE.FogExp2(0x111111, 0.028);

  /* Camera */
  const w = container.clientWidth,
    h = container.clientHeight;
  camera = new THREE.PerspectiveCamera(35, w / h, 0.1, 500);
  updateCamera();

  /* Renderer */
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setSize(w, h);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.25;
  renderer.outputEncoding = THREE.sRGBEncoding;

  /* Lights */
  ambientLight = new THREE.AmbientLight(0xffffff, 0.35);
  scene.add(ambientLight);

  keyLight = new THREE.DirectionalLight(0xffffff, 1.1);
  keyLight.position.set(6, 9, 6);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(2048, 2048);
  keyLight.shadow.camera.near = 0.5;
  keyLight.shadow.camera.far = 60;
  keyLight.shadow.camera.left = keyLight.shadow.camera.bottom = -12;
  keyLight.shadow.camera.right = keyLight.shadow.camera.top = 12;
  scene.add(keyLight);

  fillLight = new THREE.DirectionalLight(0xffffff, 0.55);
  fillLight.position.set(-6, 4, -5);
  scene.add(fillLight);

  const rimLight = new THREE.DirectionalLight(0xc9a84c, 0.4);
  rimLight.position.set(0, -1, -9);
  scene.add(rimLight);

  const underLight = new THREE.PointLight(0xc9a84c, 0.25, 8);
  underLight.position.set(0, -2.5, 0);
  scene.add(underLight);

  /* Floor platform */
  buildFloor();

  /* Car group (holds whatever GLTF model is currently loaded) */
  carGroup = new THREE.Group();
  scene.add(carGroup);

  /* GLTF loader instance, reused for every car */
  gltfLoader = new THREE.GLTFLoader();

  /* Load the first car's model */
  loadCarModel(currentCar);

  /* Grid */
  const grid = new THREE.GridHelper(24, 24, 0x1c1c1c, 0x161616);
  grid.position.y = -1.52;
  scene.add(grid);

  /* Controls */
  setupOrbit();
  window.addEventListener("resize", onResize);

  animate();
}

// ─────────────────────────────────────────────────────────────
// FLOOR
// ─────────────────────────────────────────────────────────────
function buildFloor() {
  const geo = new THREE.CircleGeometry(9, 80);
  const mat = new THREE.MeshStandardMaterial({
    color: 0x1a1a1a,
    metalness: 0.85,
    roughness: 0.25,
  });
  const floor = new THREE.Mesh(geo, mat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -1.52;
  floor.receiveShadow = true;
  scene.add(floor);

  /* Gold ring */
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(4.2, 4.4, 80),
    new THREE.MeshBasicMaterial({
      color: 0xc9a84c,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.18,
    }),
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = -1.51;
  scene.add(ring);

  /* Inner glow disc */
  const glow = new THREE.Mesh(
    new THREE.CircleGeometry(4.0, 80),
    new THREE.MeshBasicMaterial({
      color: 0xc9a84c,
      transparent: true,
      opacity: 0.03,
    }),
  );
  glow.rotation.x = -Math.PI / 2;
  glow.position.y = -1.5;
  scene.add(glow);
}

// ─────────────────────────────────────────────────────────────
// MODEL STATUS OVERLAY (loading / error feedback in the viewport)
// ─────────────────────────────────────────────────────────────
function setModelStatus(message, kind) {
  const el = document.getElementById("model-status");
  if (!el) return;
  if (!message) {
    el.style.display = "none";
    el.textContent = "";
    return;
  }
  el.style.display = "flex";
  el.textContent = message;
  el.classList.remove("status-loading", "status-error");
  el.classList.add(kind === "error" ? "status-error" : "status-loading");
}

// ─────────────────────────────────────────────────────────────
// LOAD GLTF / GLB CAR MODEL
// ─────────────────────────────────────────────────────────────
function loadCarModel(carData) {
  const token = ++loadToken; // invalidate any in-flight previous load

  setModelStatus("LOADING " + carData.brand + " " + carData.name + "...", "loading");

  gltfLoader.load(
    carData.model,
    // onLoad
    (gltf) => {
      if (token !== loadToken) return; // a newer load started, discard this one

      clearCarGroup();

      const root = gltf.scene || gltf.scenes[0];
      currentLoadedModel = root;

      // ── STEP 1: Reset to a clean transform state before measuring.
      // Some GLB exports bake a position/rotation onto the root node itself.
      // We zero it out first so every measurement below starts from a known
      // baseline, regardless of how the file was authored.
      root.position.set(0, 0, 0);
      root.rotation.set(0, 0, 0);
      root.scale.set(1, 1, 1);
      root.updateMatrixWorld(true);

      // ── STEP 2: Measure the raw model and compute a normalizing scale
      // so every car (regardless of source units — cm, mm, m) ends up at
      // a consistent on-screen size.
      const rawBox = new THREE.Box3().setFromObject(root);
      const rawSize = new THREE.Vector3();
      rawBox.getSize(rawSize);
      const largestDim = Math.max(rawSize.x, rawSize.y, rawSize.z) || 1;
      const targetLength = 4.4; // matches the proportions used elsewhere in the scene
      const normalizingScale = (targetLength / largestDim) * (carData.scale || 1);

      root.scale.setScalar(normalizingScale);
      root.updateMatrixWorld(true);

      // ── STEP 3: Re-measure AFTER scaling (never reuse the pre-scale box —
      // that was the source of the off-center bug). This box reflects the
      // model's true scaled bounds regardless of where its original pivot was.
      const scaledBox = new THREE.Box3().setFromObject(root);
      const scaledCenter = new THREE.Vector3();
      scaledBox.getCenter(scaledCenter);

      // ── STEP 4: Shift the root so its bounding-box center sits at X=0, Z=0,
      // and its lowest point rests exactly on the platform (Y = -1.52).
      // Because carGroup itself stays at position (0,0,0) by default, this
      // guarantees the camera's fixed lookAt(0, -1, 0) target is always the
      // visual center of whichever car is loaded — so the orbit point is
      // identical across every model.
      root.position.x = -scaledCenter.x;
      root.position.z = -scaledCenter.z;
      root.position.y = -scaledBox.min.y - 1.52;
      root.updateMatrixWorld(true);

      // Walk the model to: enable shadows, collect body/paint meshes for
      // recoloring, and count polygons/vertices for the info panel.
      carMeshes = [];
      let polyCount = 0;
      let vertCount = 0;
      const allMeshes = []; // {mesh, volume} — used for the size-based fallback

      root.traverse((child) => {
        if (!child.isMesh) return;
        child.castShadow = true;
        child.receiveShadow = true;

        const geo = child.geometry;
        if (geo) {
          const posAttr = geo.attributes && geo.attributes.position;
          if (posAttr) vertCount += posAttr.count;
          if (geo.index) polyCount += geo.index.count / 3;
          else if (posAttr) polyCount += posAttr.count / 3;

          // Approximate each mesh's world-space bounding-box volume, used as
          // a size signal for the "largest mesh = body" fallback heuristic.
          if (!geo.boundingBox) geo.computeBoundingBox();
          const size = new THREE.Vector3();
          geo.boundingBox.getSize(size);
          const worldScale = new THREE.Vector3();
          child.getWorldScale(worldScale);
          const volume =
            size.x * worldScale.x * size.y * worldScale.y * size.z * worldScale.z;
          allMeshes.push({ mesh: child, volume });
        }
      });

      // ── Body mesh detection, in priority order ──
      // 1) Manual override (carData.bodyMeshNames) — exact name match.
      // 2) Heuristic name match (contains "body", "paint", "exterior", "shell").
      // 3) Fallback: the single largest mesh by bounding-box volume, which in
      //    practice is almost always the car's body shell (bigger than glass,
      //    headlights, interior trim, etc).
      let bodyTargets = [];

      if (carData.bodyMeshNames && carData.bodyMeshNames.length > 0) {
        const wanted = new Set(carData.bodyMeshNames);
        bodyTargets = allMeshes
          .map((e) => e.mesh)
          .filter((m) => wanted.has(m.name));
      }

      if (bodyTargets.length === 0) {
        const namePattern = /body|paint|carpaint|exterior|shell/i;
        bodyTargets = allMeshes
          .map((e) => e.mesh)
          .filter(
            (m) =>
              namePattern.test(m.name || "") ||
              namePattern.test((m.material && m.material.name) || ""),
          );
      }

      if (bodyTargets.length === 0 && allMeshes.length > 0) {
        allMeshes.sort((a, b) => b.volume - a.volume);
        bodyTargets = [allMeshes[0].mesh];
      }

      bodyTargets.forEach((mesh) => {
        if (!mesh.material) return;
        // Give each body mesh its own material instance so recoloring one
        // car never bleeds into a shared material used elsewhere.
        if (Array.isArray(mesh.material)) {
          mesh.material = mesh.material.map((m) => m.clone());
        } else {
          mesh.material = mesh.material.clone();
        }
        carMeshes.push(mesh);
      });

      carGroup.add(root);

      currentCar.poly = Math.round(polyCount) || currentCar.poly;
      currentCar.vert = Math.round(vertCount) || currentCar.vert;

      setBodyColor(carData.color);

      /* update overlay text */
      document.getElementById("ov-brand").textContent = carData.brand;
      document.getElementById("ov-name").textContent = carData.name;
      document.getElementById("ov-year").textContent =
        carData.year + " MODEL YEAR";
      document.getElementById("ov-desc").textContent = carData.desc;

      updateInfoPanel();
      updateMatrixDisplay();
      updateMatrixBreakdown();
      setModelStatus(null);
    },
    // onProgress
    (xhr) => {
      if (token !== loadToken) return;
      if (xhr.total) {
        const pct = Math.round((xhr.loaded / xhr.total) * 100);
        setModelStatus(
          "LOADING " + carData.brand + " " + carData.name + "... " + pct + "%",
          "loading",
        );
      }
    },
    // onError
    (err) => {
      if (token !== loadToken) return;
      console.error("Failed to load model:", carData.model, err);
      clearCarGroup();
      setModelStatus(
        "MODEL FILE NOT FOUND — place '" +
          carData.model +
          "' in your project to view this car in 3D",
        "error",
      );
      document.getElementById("ov-brand").textContent = carData.brand;
      document.getElementById("ov-name").textContent = carData.name;
      document.getElementById("ov-year").textContent =
        carData.year + " MODEL YEAR";
      document.getElementById("ov-desc").textContent = carData.desc;
      updateInfoPanel();
      updateMatrixDisplay();
      updateMatrixBreakdown();
    },
  );
}

function findFirstMesh(root) {
  let found = null;
  root.traverse((child) => {
    if (!found && child.isMesh) found = child;
  });
  return found;
}

function clearCarGroup() {
  while (carGroup.children.length) {
    const child = carGroup.children[0];
    child.traverse((sub) => {
      if (sub.geometry) sub.geometry.dispose();
      if (sub.material) {
        const mats = Array.isArray(sub.material) ? sub.material : [sub.material];
        mats.forEach((m) => {
          if (m.map) m.map.dispose();
          m.dispose();
        });
      }
    });
    carGroup.remove(child);
  }
  carMeshes = [];
  currentLoadedModel = null;
}

// ─────────────────────────────────────────────────────────────
// SET BODY COLOR
// ─────────────────────────────────────────────────────────────
function setBodyColor(hexVal) {
  carMeshes.forEach((m) => {
    if (!m.material) return;
    const mats = Array.isArray(m.material) ? m.material : [m.material];
    mats.forEach((mat) => {
      if (mat.color) mat.color.setHex(hexVal);
    });
  });
  currentCar.color = hexVal;
}

// ─────────────────────────────────────────────────────────────
// ORBIT CAMERA
// ─────────────────────────────────────────────────────────────
function setupOrbit() {
  canvas.addEventListener("mousedown", (e) => {
    isDragging = true;
    lastMX = e.clientX;
    lastMY = e.clientY;
  });
  window.addEventListener("mouseup", () => (isDragging = false));
  window.addEventListener("mousemove", (e) => {
    if (!isDragging) return;
    sTheta -= (e.clientX - lastMX) * 0.007;
    sPhi = Math.max(
      0.08,
      Math.min(Math.PI / 2.2, sPhi + (e.clientY - lastMY) * 0.006),
    );
    lastMX = e.clientX;
    lastMY = e.clientY;
    updateCamera();
  });
  canvas.addEventListener(
    "wheel",
    (e) => {
      sR = Math.max(4.5, Math.min(22, sR + e.deltaY * 0.012));
      updateCamera();
    },
    { passive: true },
  );

  // Touch
  let lt = null;
  canvas.addEventListener("touchstart", (e) => {
    if (e.touches.length === 1) lt = e.touches[0];
  });
  canvas.addEventListener("touchmove", (e) => {
    if (!lt) return;
    const t = e.touches[0];
    sTheta -= (t.clientX - lt.clientX) * 0.007;
    sPhi = Math.max(
      0.08,
      Math.min(Math.PI / 2.2, sPhi + (t.clientY - lt.clientY) * 0.006),
    );
    lt = t;
    updateCamera();
  });
}

function updateCamera() {
  const x = sR * Math.sin(sPhi) * Math.sin(sTheta);
  const y = sR * Math.cos(sPhi) + 0.4;
  const z = sR * Math.sin(sPhi) * Math.cos(sTheta);
  camera.position.set(x, y, z);
  camera.lookAt(0, -1, 0);
}

// ─────────────────────────────────────────────────────────────
// RENDER LOOP
// ─────────────────────────────────────────────────────────────
function animate() {
  requestAnimationFrame(animate);

  if (autoRotate) {
    const spd = document.getElementById("sl-speed").value;
    carGroup.rotation.y += 0.0018 * (spd / 10);
  }

  // FPS
  frameCount++;
  const now = performance.now();
  if (now - lastFPSTime >= 1000) {
    document.getElementById("fps-display").textContent = frameCount + " FPS";
    frameCount = 0;
    lastFPSTime = now;
  }

  updateInfoPanel();
  if (document.getElementById("page-matrix").classList.contains("active")) {
    updateMatrixBreakdown();
  }
  renderer.render(scene, camera);
}

// ─────────────────────────────────────────────────────────────
// TRANSFORM CONTROLS
// ─────────────────────────────────────────────────────────────
function applyTranslation() {
  const tx = document.getElementById("sl-tx").value / 100;
  const ty = document.getElementById("sl-ty").value / 100;
  const tz = document.getElementById("sl-tz").value / 100;
  carGroup.position.set(tx * 3, ty * 1.5, tz * 3);
  document.getElementById("tx-val").textContent = (tx * 3).toFixed(1);
  document.getElementById("ty-val").textContent = (ty * 1.5).toFixed(1);
  document.getElementById("tz-val").textContent = (tz * 3).toFixed(1);
  updateMatrixDisplay();
  updateMatrixBreakdown();
}

function applyRotation() {
  const rx = (document.getElementById("sl-rx").value * Math.PI) / 180;
  const ry = (document.getElementById("sl-ry").value * Math.PI) / 180;
  const rz = (document.getElementById("sl-rz").value * Math.PI) / 180;
  if (!autoRotate) carGroup.rotation.set(rx, ry, rz);
  document.getElementById("rx-val").textContent =
    document.getElementById("sl-rx").value + "°";
  document.getElementById("ry-val").textContent =
    document.getElementById("sl-ry").value + "°";
  document.getElementById("rz-val").textContent =
    document.getElementById("sl-rz").value + "°";
  updateMatrixDisplay();
  updateMatrixBreakdown();
}

function applyScaling() {
  const sx = document.getElementById("sl-sx").value / 100;
  const sy = document.getElementById("sl-sy").value / 100;
  const sz = document.getElementById("sl-sz").value / 100;
  carGroup.scale.set(sx, sy, sz);
  document.getElementById("sx-val").textContent = sx.toFixed(1);
  document.getElementById("sy-val").textContent = sy.toFixed(1);
  document.getElementById("sz-val").textContent = sz.toFixed(1);
  updateMatrixDisplay();
  updateMatrixBreakdown();
}

function resetTranslation() {
  ["sl-tx", "sl-ty", "sl-tz"].forEach(
    (id) => (document.getElementById(id).value = 0),
  );
  applyTranslation();
}
function resetRotation() {
  ["sl-rx", "sl-ry", "sl-rz"].forEach(
    (id) => (document.getElementById(id).value = 0),
  );
  applyRotation();
}
function resetScale() {
  ["sl-sx", "sl-sy", "sl-sz"].forEach(
    (id) => (document.getElementById(id).value = 100),
  );
  applyScaling();
}
function resetAll() {
  resetTranslation();
  resetRotation();
  resetScale();
}

// ─────────────────────────────────────────────────────────────
// MATRIX 4×4 DISPLAY (footer, compact)
// ─────────────────────────────────────────────────────────────
function formatMatrixHTML(elements, colorRows) {
  const f = (v) => (v >= 0 ? " " + v.toFixed(2) : v.toFixed(2));
  const e = elements;
  const rows = [
    `⎡ ${f(e[0])} ${f(e[4])} ${f(e[8])}  ${f(e[12])} ⎤`,
    `⎢ ${f(e[1])} ${f(e[5])} ${f(e[9])}  ${f(e[13])} ⎥`,
    `⎢ ${f(e[2])} ${f(e[6])} ${f(e[10])} ${f(e[14])} ⎥`,
    `⎣ ${f(e[3])} ${f(e[7])} ${f(e[11])} ${f(e[15])} ⎦`,
  ];
  const colors = colorRows || ["#c9a84c", "#666", "#666", "#444"];
  return rows
    .map((r, i) => `<span style="color:${colors[i]}">${r}</span>`)
    .join("\n");
}

function updateMatrixDisplay() {
  carGroup.updateMatrix();
  document.getElementById("matrix-out").innerHTML = formatMatrixHTML(
    carGroup.matrix.elements,
  );
}

// ─────────────────────────────────────────────────────────────
// MATRIX BREAKDOWN (Transform Matrix tab — T, R, S, and final)
// ─────────────────────────────────────────────────────────────
function updateMatrixBreakdown() {
  const tEl = document.getElementById("bd-matrix-t");
  const rEl = document.getElementById("bd-matrix-r");
  const sEl = document.getElementById("bd-matrix-s");
  const finalEl = document.getElementById("bd-matrix-final");
  const valuesEl = document.getElementById("matrix-page-values");
  if (!tEl || !rEl || !sEl || !finalEl) return;

  carGroup.updateMatrix();

  const tMat = new THREE.Matrix4().makeTranslation(
    carGroup.position.x,
    carGroup.position.y,
    carGroup.position.z,
  );
  const rMat = new THREE.Matrix4().makeRotationFromEuler(carGroup.rotation);
  const sMat = new THREE.Matrix4().makeScale(
    carGroup.scale.x,
    carGroup.scale.y,
    carGroup.scale.z,
  );

  tEl.innerHTML = formatMatrixHTML(tMat.elements, [
    "#c9a84c",
    "#888",
    "#888",
    "#555",
  ]);
  rEl.innerHTML = formatMatrixHTML(rMat.elements, [
    "#c9a84c",
    "#888",
    "#888",
    "#555",
  ]);
  sEl.innerHTML = formatMatrixHTML(sMat.elements, [
    "#c9a84c",
    "#888",
    "#888",
    "#555",
  ]);
  finalEl.innerHTML = formatMatrixHTML(carGroup.matrix.elements);

  if (valuesEl) {
    valuesEl.innerHTML = `
      <div class="mpv-row"><span class="mpv-label">Position</span><span class="mpv-val">x: ${carGroup.position.x.toFixed(2)}, y: ${carGroup.position.y.toFixed(2)}, z: ${carGroup.position.z.toFixed(2)}</span></div>
      <div class="mpv-row"><span class="mpv-label">Rotation</span><span class="mpv-val">x: ${((carGroup.rotation.x * 180) / Math.PI).toFixed(1)}°, y: ${((carGroup.rotation.y * 180) / Math.PI).toFixed(1)}°, z: ${((carGroup.rotation.z * 180) / Math.PI).toFixed(1)}°</span></div>
      <div class="mpv-row"><span class="mpv-label">Scale</span><span class="mpv-val">x: ${carGroup.scale.x.toFixed(2)}, y: ${carGroup.scale.y.toFixed(2)}, z: ${carGroup.scale.z.toFixed(2)}</span></div>
    `;
  }
}

// ─────────────────────────────────────────────────────────────
// INFO PANEL
// ─────────────────────────────────────────────────────────────
function updateInfoPanel() {
  document.getElementById("info-poly").textContent =
    currentCar.poly.toLocaleString();
  document.getElementById("info-vert").textContent =
    currentCar.vert.toLocaleString();
  document.getElementById("info-px").textContent =
    carGroup.position.x.toFixed(2);
  document.getElementById("info-py").textContent =
    carGroup.position.y.toFixed(2);
  const ry = (((carGroup.rotation.y * 180) / Math.PI) % 360).toFixed(0);
  document.getElementById("info-ry").textContent = ry + "°";
  document.getElementById("info-sc").textContent =
    carGroup.scale.x.toFixed(2) + "x";
}

// ─────────────────────────────────────────────────────────────
// LIGHTING CONTROLS
// ─────────────────────────────────────────────────────────────
function updateLighting() {
  const amb = document.getElementById("sl-ambient").value / 100;
  const key = document.getElementById("sl-key").value / 100;
  const fill = document.getElementById("sl-fill").value / 100;
  ambientLight.intensity = amb;
  keyLight.intensity = key;
  fillLight.intensity = fill;
  document.getElementById("amb-val").textContent = amb.toFixed(1);
  document.getElementById("key-val").textContent = key.toFixed(1);
  document.getElementById("fill-val").textContent = fill.toFixed(1);
}

function moveLightX() {
  const v = document.getElementById("sl-lx").value / 100;
  keyLight.position.x = v;
  document.getElementById("lx-val").textContent = v.toFixed(1);
}
function moveLightY() {
  const v = document.getElementById("sl-ly").value / 100;
  keyLight.position.y = v;
  document.getElementById("ly-val").textContent = v.toFixed(1);
}

function applyPreset(name, btn) {
  document
    .querySelectorAll(".preset-btn")
    .forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  const p = PRESETS[name];
  ambientLight.intensity = p.ambient;
  keyLight.intensity = p.key;
  fillLight.intensity = p.fill;
  keyLight.color.setHex(p.lColor);
  fillLight.color.setHex(p.lColor);
  scene.background = new THREE.Color(p.bg);
  if (scene.fog) scene.fog.color.setHex(p.bg);
  document.getElementById("sl-ambient").value = p.ambient * 100;
  document.getElementById("sl-key").value = p.key * 100;
  document.getElementById("sl-fill").value = p.fill * 100;
  document.getElementById("amb-val").textContent = p.ambient.toFixed(1);
  document.getElementById("key-val").textContent = p.key.toFixed(1);
  document.getElementById("fill-val").textContent = p.fill.toFixed(1);
}

// ─────────────────────────────────────────────────────────────
// MATERIAL CONTROLS (applies metalness/roughness/shininess to whatever
// material types are present on the loaded GLTF body meshes)
// ─────────────────────────────────────────────────────────────
function updateMaterial() {
  const metal = document.getElementById("sl-metal").value / 100;
  const rough = document.getElementById("sl-rough").value / 100;
  const shi = parseInt(document.getElementById("sl-shine").value);

  document.getElementById("met-val").textContent = metal.toFixed(1);
  document.getElementById("rou-val").textContent = rough.toFixed(1);
  document.getElementById("shi-val").textContent = shi;

  carMeshes.forEach((m) => {
    if (!m.material) return;
    const mats = Array.isArray(m.material) ? m.material : [m.material];
    mats.forEach((mat) => {
      if ("metalness" in mat) mat.metalness = metal;
      if ("roughness" in mat) mat.roughness = rough;
      if ("shininess" in mat) mat.shininess = shi;
      mat.needsUpdate = true;
    });
  });
}

// ─────────────────────────────────────────────────────────────
// VIEW MODES
// ─────────────────────────────────────────────────────────────
function setViewMode(mode, btn) {
  document
    .querySelectorAll(".vm-btn")
    .forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  viewMode = mode;
  carGroup.traverse((child) => {
    if (!child.isMesh || !child.material) return;
    const mats = Array.isArray(child.material) ? child.material : [child.material];
    mats.forEach((mat) => {
      mat.wireframe = mode === "wireframe";
      if ("flatShading" in mat) mat.flatShading = mode === "flat";
      mat.needsUpdate = true;
    });
  });
}

// ─────────────────────────────────────────────────────────────
// AUTO ROTATE
// ─────────────────────────────────────────────────────────────
function toggleAnim() {
  autoRotate = !autoRotate;
  const btn = document.getElementById("anim-btn");
  btn.classList.toggle("active", autoRotate);
  btn.textContent = autoRotate ? "⏸ STOP ROTATE" : "▶ AUTO ROTATE";
}

// ─────────────────────────────────────────────────────────────
// CAR SELECT
// ─────────────────────────────────────────────────────────────
function selectCar(idx) {
  currentCar = CARS[idx];
  loadCarModel(currentCar);
  document
    .querySelectorAll(".car-card")
    .forEach((c, i) => c.classList.toggle("active", i === idx));
  resetAll();
  syncColorSwatchActive();
  renderSpecsPage();
}

function syncColorSwatchActive() {
  const swatches = document.querySelectorAll(".swatch");
  swatches.forEach((sw, i) => {
    sw.classList.toggle("active", COLORS[i] && COLORS[i].val === currentCar.color);
  });
}

// ─────────────────────────────────────────────────────────────
// TAB NAVIGATION
// ─────────────────────────────────────────────────────────────
function setTab(btn, tab) {
  document
    .querySelectorAll(".top-nav button")
    .forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");

  document
    .querySelectorAll(".tab-page")
    .forEach((p) => p.classList.remove("active"));

  const pageId = "page-" + tab;
  const page = document.getElementById(pageId);
  if (page) page.classList.add("active");

  if (tab === "matrix") updateMatrixBreakdown();
  if (tab === "specs") renderSpecsPage();

  // Resize the renderer in case the viewport size changed while hidden
  if (tab === "showroom") {
    requestAnimationFrame(onResize);
  }
}

// ─────────────────────────────────────────────────────────────
// TECHNICAL SPECS PAGE
// ─────────────────────────────────────────────────────────────
function renderSpecsPage() {
  const car = currentCar;
  document.getElementById("specs-brand").textContent = car.brand;
  document.getElementById("specs-name").textContent = car.name;
  document.getElementById("specs-year").textContent = car.year + " MODEL YEAR";
  document.getElementById("specs-tag").textContent = car.tag;
  document.getElementById("specs-price").textContent = car.price;

  const grid = document.getElementById("specs-grid");
  grid.innerHTML = "";
  SPEC_LABELS.forEach(([key, label]) => {
    const value = car.specs && car.specs[key] ? car.specs[key] : "—";
    const cell = document.createElement("div");
    cell.className = "spec-cell";
    cell.innerHTML = `
      <div class="spec-cell-label">${label}</div>
      <div class="spec-cell-val">${value}</div>
    `;
    grid.appendChild(cell);
  });
}

// ─────────────────────────────────────────────────────────────
// BUILD UI
// ─────────────────────────────────────────────────────────────
function buildCarList() {
  const list = document.getElementById("car-list");
  CARS.forEach((car, i) => {
    const div = document.createElement("div");
    div.className = "car-card" + (i === 0 ? " active" : "");
    div.innerHTML = `
      <div class="car-card-brand">${car.brand}</div>
      <div class="car-card-name">${car.name}</div>
      <div class="car-card-price">${car.price}</div>
      <div class="car-card-tag">${car.tag}</div>`;
    div.onclick = () => selectCar(i);
    list.appendChild(div);
    if (i < CARS.length - 1) {
      const d = document.createElement("div");
      d.className = "divider";
      list.appendChild(d);
    }
  });
}

function buildColorSwatches() {
  const wrap = document.getElementById("color-swatches");
  COLORS.forEach((c, i) => {
    const col = document.createElement("div");
    col.style.cssText =
      "display:flex;flex-direction:column;align-items:center;";
    const sw = document.createElement("div");
    sw.className = "swatch" + (i === 0 ? " active" : "");
    sw.style.background = c.hex;
    sw.onclick = () => {
      document
        .querySelectorAll(".swatch")
        .forEach((s) => s.classList.remove("active"));
      sw.classList.add("active");
      setBodyColor(c.val);
    };
    const lbl = document.createElement("div");
    lbl.className = "swatch-label";
    lbl.textContent = c.name;
    col.appendChild(sw);
    col.appendChild(lbl);
    wrap.appendChild(col);
  });
}

// ─────────────────────────────────────────────────────────────
// RESIZE
// ─────────────────────────────────────────────────────────────
function onResize() {
  if (!camera || !renderer) return;
  const w = container.clientWidth,
    h = container.clientHeight;
  if (w === 0 || h === 0) return;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h);
}

// ─────────────────────────────────────────────────────────────
// BOOT
// ─────────────────────────────────────────────────────────────
window.addEventListener("load", () => {
  const msgs = [
    "LOADING ASSETS...",
    "BUILDING 3D GEOMETRY...",
    "APPLYING PHONG SHADERS...",
    "READY",
  ];
  let mi = 0;
  const iv = setInterval(() => {
    if (++mi >= msgs.length) clearInterval(iv);
    else document.getElementById("load-pct").textContent = msgs[mi];
  }, 650);

  setTimeout(() => {
    buildCarList();
    buildColorSwatches();
    renderSpecsPage();
    initThree();
    updateMatrixDisplay();
    updateMatrixBreakdown();

    const loading = document.getElementById("loading");
    loading.style.opacity = "0";
    setTimeout(() => {
      loading.style.display = "none";
      document.getElementById("app").classList.add("visible");
    }, 850);
  }, 2700);
});