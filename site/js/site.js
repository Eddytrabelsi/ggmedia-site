/* GG Media Studio · logo GG cromato in 3D, viaggio a capitoli, cartelle dei servizi, card del feed */
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";
import Lenis from "lenis";

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const small = () => innerWidth < 700;
const lenis = reduce ? null : new Lenis({ lerp: .1, smoothWheel: true, wheelMultiplier: .9 });
window.lenis = lenis;

/* ======================= SCENA 3D ======================= */
const canvas = $("#webgl");
const clock = new THREE.Clock();
let scene, camera, renderer, logo, glints, glintData = [];
let journeyP = 0, smoothJ = 0, mouseX = 0, mouseY = 0, tMouseX = 0, tMouseY = 0;
const GLINTS = small() ? 120 : 220;
const uniforms = { uTime: { value: 0 }, uRes: { value: new THREE.Vector2(innerWidth, innerHeight) }, uMouse: { value: new THREE.Vector2() }, uScroll: { value: 0 } };

// fondo: seta lilla che ondeggia, con riflessi color burro
function background() {
  const vertexShader = "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }";
  const fragmentShader = `
    uniform float uTime; uniform vec2 uRes; uniform vec2 uMouse; uniform float uScroll;
    void main(){
      vec2 uv = (gl_FragCoord.xy - .5 * uRes) / uRes.y;
      float t = uTime * .07, s = uScroll * 4.0;
      vec2 w = uv;
      w.x += sin(uv.y * 2.2 + t + s) * .32; w.y += cos(uv.x * 2.0 - t * .8 - s * .7) * .3;
      w += uMouse * .04;
      float f = sin(dot(w, vec2(.8, .6)) * 2.6 + t * 1.4) * .55 + cos(dot(w, vec2(-.6, .8)) * 3.4 - t) * .3 + sin(length(w) * 4.0 - t * 2.0) * .15;
      vec3 base = vec3(.84, .75, .875), deep = vec3(.74, .62, .80), hi = vec3(.97, .93, .97), butter = vec3(.98, .95, .80);
      vec3 col = mix(deep, base, smoothstep(-.7, .2, f));
      col = mix(col, hi, smoothstep(.35, .95, f) * .7);
      float crest = pow(max(0., 1. - abs(f - .55)), 10.0);
      col = mix(col, butter, crest * .45);
      col *= 1. - dot(uv, uv) * .08;
      gl_FragColor = vec4(col, 1.0);
    }`;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.ShaderMaterial({ vertexShader, fragmentShader, uniforms, depthWrite: false, depthTest: false }));
  m.position.z = -10; m.renderOrder = -10; camera.add(m);
}

// il marchio ufficiale ∞ (img/logo/mark.svg, tracciato dal logo) estruso in cromo
function buildLogo() {
  logo = new THREE.Group();
  scene.add(logo);
  fetch(new URL("../img/logo/mark.svg", import.meta.url)).then((r) => r.text()).then((txt) => {
    const shapes = new SVGLoader().parse(txt).paths.flatMap((p) => SVGLoader.createShapes(p));
    const geo = new THREE.ExtrudeGeometry(shapes, { depth: 110, bevelEnabled: true, bevelThickness: 26, bevelSize: 14, bevelSegments: 8, curveSegments: 40 });
    geo.center();
    const chrome = new THREE.MeshPhysicalMaterial({ color: "#ffffff", metalness: 1, roughness: .2, clearcoat: .6, clearcoatRoughness: .15, envMapIntensity: 2.4 });
    const mesh = new THREE.Mesh(geo, chrome);
    mesh.scale.setScalar(2.7 / 1100);
    mesh.rotation.x = Math.PI; // le y dello SVG vanno verso il basso
    logo.add(mesh);
    logo.scale.setScalar(.01);
    logo.userData.born = clock.elapsedTime;
  });
}

function buildGlints() {
  const c = document.createElement("canvas"); c.width = c.height = 32;
  const g = c.getContext("2d"), gr = g.createRadialGradient(16, 16, 0, 16, 16, 16);
  gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(.3, "rgba(255,250,235,.7)"); gr.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 32, 32);
  const pos = new Float32Array(GLINTS * 3);
  for (let i = 0; i < GLINTS; i++) {
    pos[i * 3] = (Math.random() - .5) * 8; pos[i * 3 + 1] = (Math.random() - .5) * 6; pos[i * 3 + 2] = (Math.random() - .5) * 6;
    glintData.push({ v: .05 + Math.random() * .12, ph: Math.random() * 6.28, sw: .3 + Math.random() });
  }
  const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  glints = new THREE.Points(geo, new THREE.PointsMaterial({ size: .05, map: new THREE.CanvasTexture(c), transparent: true, opacity: .9, depthWrite: false }));
  scene.add(glints);
}

function initScene() {
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(42, innerWidth / innerHeight, .1, 100);
  camera.position.set(0, .2, 6);
  scene.add(camera);
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  renderer.setSize(innerWidth, innerHeight);
  renderer.setPixelRatio(Math.min(devicePixelRatio, small() ? 1.25 : 1.5));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.5;
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), .03).texture;
  const key = new THREE.DirectionalLight("#ffffff", 3); key.position.set(3, 4, 5); scene.add(key);
  const rim = new THREE.DirectionalLight("#e7c9ff", 4); rim.position.set(-4, 2, -3); scene.add(rim);
  const warm = new THREE.DirectionalLight("#fff1c8", 2); warm.position.set(0, -4, 3); scene.add(warm);
  background(); buildLogo(); buildGlints();
}
function onResize() {
  camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight); renderer.setPixelRatio(Math.min(devicePixelRatio, small() ? 1.25 : 1.5));
  uniforms.uRes.value.set(innerWidth, innerHeight);
}

/* ======================= VIAGGIO ======================= */
const journey = $("#journey");
function readScroll() {
  const span = journey.offsetHeight - innerHeight;
  journeyP = span > 0 ? Math.max(0, scrollY / span) : 0;
  document.body.classList.toggle("after", journeyP > 1);
  document.body.classList.toggle("moved", scrollY > 40);
  hd.classList.toggle("solid", journeyP > .98);
}
// titoli parola per parola (le parole in corsivo restano intere)
$$(".s-title").forEach((t) => {
  let k = 0;
  const wrap = (node) => {
    [...node.childNodes].forEach((n) => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach((p) => {
          if (!p) return;
          if (/^\s+$/.test(p)) { frag.append(" "); return; }
          const s = document.createElement("span"); s.className = "w"; s.style.transitionDelay = (k++ * .06) + "s"; s.textContent = p; frag.append(s);
        });
        n.replaceWith(frag);
      } else if (n.nodeName === "EM") {
        const s = document.createElement("span"); s.className = "w"; s.style.transitionDelay = (k++ * .06) + "s"; n.replaceWith(s); s.append(n);
      }
    });
  };
  wrap(t);
});
const slides = [[-.2, .18], [.26, .46], [.52, .72], [.78, 1.02]];
let lastP = -1;
function updateSlides(p) {
  if (Math.abs(p - lastP) < .0005) return; lastP = p;
  slides.forEach(([a, b], i) => {
    $("#slide-" + (i + 1)).classList.toggle("active", p >= a && p <= b);
    $("#dash-" + (i + 1)).style.height = Math.max(0, Math.min(1, (p - i * .25) / .25)) * 100 + "%";
  });
}

/* ======================= CICLO ======================= */
const look = new THREE.Vector3(), camPos = new THREE.Vector3();
let visible = true;
function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), .05), t = clock.elapsedTime;
  smoothJ += (journeyP - smoothJ) * (reduce ? 1 : .085);
  mouseX += (tMouseX - mouseX) * .05; mouseY += (tMouseY - mouseY) * .05;
  updateSlides(smoothJ);
  moveCursor();
  // finito il viaggio le sezioni coprono la scena: niente disegno, niente consumo
  if (!renderer || smoothJ > 1.08 || !visible) return;
  const j = Math.min(1, smoothJ), sm = small();
  if (logo && logo.userData.born !== undefined) {
    const k = Math.min(1, (t - logo.userData.born) / 1.4), e = 1 - Math.pow(1 - k, 4);
    logo.scale.setScalar(.01 + e * .99);
    logo.rotation.y = mouseX * .35 + Math.sin(t * .5) * .12 + j * Math.PI * 2;
    logo.rotation.x = mouseY * .2 + Math.sin(t * .4) * .06;
    logo.rotation.z = Math.sin(t * .3) * .04;
    logo.position.y = Math.sin(t * .8) * .05;
  }
  if (glints) {
    const a = glints.geometry.attributes.position.array;
    for (let i = 0; i < GLINTS; i++) {
      const k = i * 3, g = glintData[i];
      a[k + 1] += g.v * dt; a[k] += Math.sin(t * g.sw + g.ph) * .08 * dt;
      if (a[k + 1] > 3) { a[k + 1] = -3; a[k] = (Math.random() - .5) * 8; }
    }
    glints.geometry.attributes.position.needsUpdate = true;
    glints.material.size = .045 + Math.sin(t * 3) * .008;
  }
  // la camera si avvicina e si allontana; il logo passa da destra a sinistra secondo il capitolo
  const fit = 2.3 / (Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.aspect) + 1;
  const r = Math.max(5.4, fit) - Math.sin(j * Math.PI) * .9;
  camPos.set(Math.sin(j * Math.PI * 2) * .6, .15 + Math.sin(j * Math.PI) * .5, r);
  camera.position.lerp(camPos, reduce ? 1 : .08);
  look.set(sm ? 0 : -1.15 * Math.cos(Math.PI * j * 3.6), sm ? -1.05 : -.1, 0);
  camera.lookAt(look);
  uniforms.uTime.value = t; uniforms.uScroll.value = j; uniforms.uMouse.value.set(mouseX, -mouseY);
  renderer.render(scene, camera);
}

/* ======================= CURSORE ======================= */
// il marchio ∞ segue il mouse da vicino; la bolla dietro arriva in ritardo, si allunga con la velocità
// e sopra gli elementi giusti diventa un'etichetta (trascina, apri, xoxo)
const curB = $(".cur-blob"), curM = $(".cur-mark"), curL = $(".cur-label"), body = document.body;
const IT = document.documentElement.lang === "it";
const LABELS = { drag: IT ? "trascina" : "drag", open: IT ? "apri" : "open" };
let cx = innerWidth / 2, cy = innerHeight / 2, bx = cx, by = cy, mx = cx, my = cy, labelled = false;
const aura = $(".aura");
let auraX = 0, auraY = 0;
function moveCursor() {
  // lo sfondo delle sezioni segue un poco il mouse
  if (aura && document.body.classList.contains("after")) {
    auraX += (tMouseX * 60 - auraX) * .04; auraY += (tMouseY * 40 - auraY) * .04;
    aura.style.setProperty("--ax", auraX.toFixed(1)); aura.style.setProperty("--ay", auraY.toFixed(1));
  }
  mx += (cx - mx) * .32; my += (cy - my) * .32;
  bx += (cx - bx) * .13; by += (cy - by) * .13;
  const dx = cx - bx, dy = cy - by, d = Math.hypot(dx, dy);
  const s = labelled ? 0 : Math.min(d / 260, .32), ang = Math.atan2(dy, dx);
  curB.style.transform = `translate3d(${bx}px,${by}px,0) translate(-50%,-50%) rotate(${ang}rad) scale(${1 + s},${1 - s * .7}) rotate(${-ang}rad)`;
  const tilt = Math.max(-28, Math.min(28, (cx - mx) * .9));
  curM.style.transform = `translate3d(${mx}px,${my}px,0) translate(-50%,-50%) rotate(${tilt}deg)`;
}
function cursorState(el) {
  const tag = el.closest(".deck") || el.closest("[data-cursor], .folder, a, button, summary");
  let label = "";
  if (tag) label = tag.dataset.cursor || (tag.classList.contains("deck") ? LABELS.drag : tag.classList.contains("folder") && tag.getAttribute("aria-pressed") !== "true" ? LABELS.open : "");
  labelled = !!label;
  if (label && curL.textContent !== label) curL.textContent = label;
  body.classList.toggle("c-label", labelled);
  body.classList.toggle("c-hover", !!tag && !labelled);
  body.classList.toggle("c-dark", !!el.closest("[data-dark]"));
}
addEventListener("pointermove", (e) => {
  if (e.pointerType !== "mouse") return;
  cx = e.clientX; cy = e.clientY;
  tMouseX = e.clientX / innerWidth - .5; tMouseY = e.clientY / innerHeight - .5;
  body.classList.remove("c-out"); body.classList.add("c-on");
  cursorState(e.target);
}, { passive: true });
addEventListener("pointerdown", () => body.classList.add("c-down"));
addEventListener("pointerup", () => body.classList.remove("c-down"));
document.addEventListener("mouseleave", () => body.classList.add("c-out"));
// anche quando la pagina scorre sotto il mouse fermo
addEventListener("scroll", () => { const el = document.elementFromPoint(cx, cy); if (el) cursorState(el); }, { passive: true });

/* ======================= MENU E ANCORE ======================= */
const hd = $(".hd"), nav = $("#nav"), burger = $(".burger");
burger.addEventListener("click", () => {
  const o = burger.getAttribute("aria-expanded") !== "true";
  burger.setAttribute("aria-expanded", o); nav.classList.toggle("open", o);
  if (lenis) o ? lenis.stop() : lenis.start();
});
$$('a[href^="#"]').forEach((a) => a.addEventListener("click", (e) => {
  const id = a.getAttribute("href"); const el = id === "#top" ? document.body : $(id); if (!el) return;
  e.preventDefault();
  if (nav.classList.contains("open")) burger.click();
  if (lenis) lenis.scrollTo(id === "#top" ? 0 : el, { offset: -70, duration: 1.4 }); else el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
}));

/* ======================= COMPARSE ======================= */
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
$$("[data-r]").forEach((el) => io.observe(el));

/* ======================= CARTELLE DEI SERVIZI ======================= */
const win = $("#win");
$$(".folder").forEach((f) => f.addEventListener("click", () => {
  $$(".folder").forEach((x) => x.setAttribute("aria-pressed", x === f));
  $$(".pane").forEach((p) => (p.hidden = p.id !== "pane-" + f.dataset.open));
  win.classList.remove("pop"); void win.offsetWidth; win.classList.add("pop");
  if (small()) win.scrollIntoView({ behavior: "smooth", block: "nearest" });
}));

/* ======================= CARD DEL FEED: nastro che scorre, si trascina, si inclina ======================= */
(function deck() {
  const deck = $("#deck"), track = $("#deckTrack");
  track.innerHTML += track.innerHTML; // due copie per il giro continuo
  const cards = $$(".card", track);
  let x = 0, vel = 0, dragging = false, lastX = 0, moved = 0, hover = false, half = 0, offs = [], cw = 0, live = false;
  const tilt = cards.map(() => ({ rx: 0, ry: 0, tx: 0, ty: 0 }));
  const measure = () => { half = track.scrollWidth / 2; offs = cards.map((c) => c.offsetLeft); cw = cards[0].offsetWidth; };
  measure(); addEventListener("resize", measure); addEventListener("load", measure);
  new IntersectionObserver(([e]) => { live = e.isIntersecting; }, { rootMargin: "100px" }).observe(deck);
  deck.addEventListener("pointerdown", (e) => { dragging = true; moved = 0; lastX = e.clientX; vel = 0; deck.classList.add("grab"); });
  addEventListener("pointermove", (e) => { if (!dragging) return; const dx = e.clientX - lastX; x += dx; vel = dx; lastX = e.clientX; moved += Math.abs(dx); });
  const up = () => { dragging = false; deck.classList.remove("grab"); };
  addEventListener("pointerup", up); addEventListener("pointercancel", up);
  deck.addEventListener("mouseenter", () => (hover = true)); deck.addEventListener("mouseleave", () => (hover = false));
  cards.forEach((c, i) => {
    c.addEventListener("click", (e) => { if (moved > 6) e.preventDefault(); });
    c.addEventListener("dragstart", (e) => e.preventDefault());
    c.addEventListener("pointermove", (e) => {
      const r = c.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      tilt[i].ty = (px - .5) * 22; tilt[i].tx = -(py - .5) * 18;
      c.style.setProperty("--gx2", px * 100 + "%"); c.style.setProperty("--gy2", py * 100 + "%");
    });
    c.addEventListener("pointerleave", () => { tilt[i].tx = tilt[i].ty = 0; });
  });
  (function loop() {
    requestAnimationFrame(loop);
    if (!live) return;
    if (!dragging) { vel *= .94; x += vel; if (!reduce && !hover) x -= .5; }
    if (half > 0) x = ((x % half) - half) % half;
    track.style.transform = `translate3d(${x}px,0,0)`;
    const mid = innerWidth / 2, now = performance.now();
    cards.forEach((c, i) => {
      const left = offs[i] + x;
      if (left + cw < -150 || left > innerWidth + 150) return;
      const d = Math.max(-1.3, Math.min(1.3, (left + cw / 2 - mid) / mid)), tl = tilt[i];
      tl.rx += (tl.tx - tl.rx) * .12; tl.ry += (tl.ty - tl.ry) * .12;
      const sway = reduce ? 0 : Math.sin(now / 1500 + i);
      c.firstElementChild.style.transform = `rotateY(${-d * 12 + tl.ry}deg) rotateX(${tl.rx + sway}deg) translateZ(${(1 - Math.abs(d)) * 36}px) translateY(${sway * 6}px)`;
    });
  })();
})();

/* ======================= AVVIO ======================= */
try { initScene(); } catch (e) { canvas.remove(); }
addEventListener("resize", () => { if (renderer) onResize(); readScroll(); });
addEventListener("scroll", readScroll, { passive: true });
document.addEventListener("visibilitychange", () => { visible = !document.hidden; });
if (lenis) { lenis.on("scroll", readScroll); (function raf(time) { lenis.raf(time); requestAnimationFrame(raf); })(performance.now()); }
readScroll();
animate();
