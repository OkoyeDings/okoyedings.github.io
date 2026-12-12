const projects = [ // [title, description, url, screenshot name in previews/]
  ['Lotte Global Log', 'Shipping website', 'https://lottegloballog.com/', 'lotte'],
  ['Genlabs', 'Pharmaceutical store', 'http://genlabs.tr/', 'genlabs'],
  ['Jekwu’s Luxury Fashion', 'Stock management system', 'https://jekwusluxuryfashion.com/', 'jekwu'],
  ['Carlos Delivery Express', 'Gift delivery website', 'https://carlosdeliveryexpress.com/', 'carlos'],
  ['Dacq Judge', 'Celebrity portfolio website', 'http://dacqjudge.com/', 'dacqjudge'],
  ['Spenagro', 'Agricultural website', 'https://www.spenagro.com/', 'spenagro'],
];
const helix = document.getElementById('helix');
const contact = document.getElementById('contact');

const details = {
  genlabs: 'A store where customers can browse pharmaceutical products from a phone or computer. Clear product pages help people find what they need quickly.',
  jekwu: 'A system built to help keep track of stock and records in one place. It is meant to save time and reduce manual paperwork.',
  carlos: 'A website that presents a gift delivery service and helps customers get in touch. The layout keeps the service easy to understand on any screen.',
  dacqjudge: 'A portfolio that presents a public personality, their story and their work. It gives visitors one place to learn about them.',
  spenagro: 'A website presenting agro produce to local and global buyers, with a products section and a waitlist. It speaks to manufacturers, retailers and importers.',
};
projects.forEach(([title, text, url, file], i) => {
  const el = document.createElement('section');
  el.className = 'panel';
  if (!i) el.id = 'work';
  el.innerHTML = `<h2>${title}</h2><p><b>${text}</b></p><p>${details[file] || ''}</p><div class="shot"><span>${title}</span><img alt="Preview of ${title}" src="previews/${file}.jpg"><a class="peek" href="${url}" target="_blank" rel="noopener" aria-label="Visit ${title}"><i class="glass"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>Visit link</i></a></div>`;
  const img = el.querySelector('img');
  img.onerror = () => {
    img.onerror = () => img.remove();
    img.src = `https://image.thum.io/get/wait/12/width/900/crop/700/noanimate/${url}`;
  };
  helix.insertBefore(el, contact);
});

const panels = [...helix.querySelectorAll('.panel')];
const TURN = 28, PER = 10;
document.getElementById('track').style.height = panels.length * 130 + 'vh';

let current = 0, shown = -1, last = 0;
// Each page orbits the model: the active one rests beside it, the others swing round the back
function place() {
  const w = innerWidth, h = innerHeight, small = w <= 900;
  panels.forEach((el, i) => {
    const p = i - current, away = Math.abs(p);
    const angle = small ? p * Math.PI : Math.PI / 2 + p * Math.PI;
    const side = Math.sin(angle), depth = Math.cos(angle);
    const x = side * w * (small ? 0.47 : 0.31);
    const y = p * h * (small ? 0.36 : 0.66); // next pages wait below and climb to the centre
    const scale = small ? 0.75 + 0.25 * depth : 0.9 + 0.1 * side + 0.12 * depth;
    el.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale}) ${small ? `perspective(900px) rotateY(${side * 50}deg)` : ''}`;
    el.style.zIndex = depth < -0.05 ? 0 : 2; // the model sits at 1
    el.style.opacity = Math.max(0, away < 1 ? 1 - away * (small ? 0.6 : 0.78) : (small ? 0.4 : 0.22) * (2 - away));
    el.style.visibility = away < 1.8 ? 'visible' : 'hidden';
    el.inert = away > 0.5;
  });
}
function layout() { shown = -1; }

// Stars
const canvas = document.getElementById('stars'), ctx = canvas.getContext('2d');
const stars = Array.from({ length: 220 }, (_, i) => [Math.random(), Math.random(), Math.random() * 1.6 + 0.4, ['#fff', '#fff', '#fff', '#d4af37'][i % 4]]);
function sky() {
  if (canvas.width !== innerWidth || canvas.height !== innerHeight) { canvas.width = innerWidth; canvas.height = innerHeight; }
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const [x, y, r, c] of stars) {
    ctx.fillStyle = c;
    const py = ((y * canvas.height - current * r * 60) % canvas.height + canvas.height) % canvas.height;
    ctx.fillRect(x * canvas.width, py, r, r);
  }
}

// Slide the glass lens to the menu item for the section in view
const tabs = [...document.querySelectorAll('[data-go]')];
document.getElementById('dock').classList.add('glass');
const lens = document.getElementById('lens');
function dock() {
  const now = Math.round(current);
  let active = tabs[0];
  tabs.forEach(t => { if (panels.findIndex(p => p.id === t.dataset.go) <= now) active = t; });
  tabs.forEach(t => t.classList.toggle('on', t === active));
  lens.style.width = active.offsetWidth + 'px';
  lens.style.transform = `translateX(${active.offsetLeft}px)`;
}

// 3D model: turns 60° per section and moves between full-body and close-up views
let renderer, scene, camera, figure;
function pose() {
  if (!figure) return;
  // [height looked at, camera distance]; phone views keep the head below the top edge
  const views = innerWidth > 900 ? [[0.86, 3.6], [1.3, 2.3]] : [[0.82, 4.0], [1.2, 2.75]];
  const i = Math.floor(current), mix = current - i;
  const [y1, d1] = views[i % 2], [y2, d2] = views[(i + 1) % 2];
  const y = y1 + (y2 - y1) * mix, d = d1 + (d2 - d1) * mix;
  const w = innerWidth, h = innerHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
    camera.updateProjectionMatrix();
  camera.position.set(0, y, d);
  camera.lookAt(0, y, 0);
  figure.rotation.y = current * Math.PI / 7; // about 26° per page
  renderer.render(scene, camera);
}
const note = document.getElementById('loading');
try {
  renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('model'), alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(30, 1, 0.1, 20);
  const skin = new THREE.TextureLoader().load('model.jpg', () => pose());
  skin.flipY = false;
  new THREE.GLTFLoader().load('model.glb', gltf => {
    figure = gltf.scene;
    figure.traverse(o => { if (o.isMesh) o.material = new THREE.MeshBasicMaterial({ map: skin, side: THREE.DoubleSide }); });
    scene.add(figure);
    note.remove();
    pose();
  }, e => note.textContent = `Loading 3D model… ${Math.round(e.loaded / 1048576 * 10) / 10} MB`,
  () => note.textContent = 'The 3D model loads on the live site or a local server, not from a double-clicked file.');
} catch (err) {
  note.textContent = 'The 3D model could not be shown in this browser.';
}
addEventListener('resize', pose);

// Ease toward the scroll position every frame for smooth motion
const calm = matchMedia('(prefers-reduced-motion: reduce)');
function frame(time) {
  const dt = Math.min(50, time - last);
  last = time;
  const target = scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight) * (panels.length - 1);
  current += (target - current) * (calm.matches ? 1 : 1 - Math.exp(-dt / 240));
  if (Math.abs(target - current) < 0.0005) current = target;
  if (current !== shown) {
    shown = current;
    place();
    sky();
    dock();
    pose();
    document.querySelectorAll('.planet').forEach(el => {
      const { x, y, s } = el.dataset;
      el.style.transform = `translate3d(${+x + Math.sin(current * 0.7 + +y) * 5}vw, ${+y + current * s}vh, 0) rotate(${current * 2}deg)`;
    });
  }
  requestAnimationFrame(frame);
}

document.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => {
  const i = panels.findIndex(p => p.id === b.dataset.go);
  scrollTo({ top: i / (panels.length - 1) * (document.documentElement.scrollHeight - innerHeight), behavior: 'smooth' });
}));

// Light on the glass follows the pointer
addEventListener('pointermove', e => {
  const g = e.target.closest?.('.glass, .btn');
  if (!g) return;
  const b = g.getBoundingClientRect();
  g.style.setProperty('--mx', `${(e.clientX - b.left) / b.width * 100}%`);
  g.style.setProperty('--my', `${(e.clientY - b.top) / b.height * 100}%`);
});

document.getElementById('form').addEventListener('submit', e => {
  e.preventDefault();
  const f = new FormData(e.target);
  location.href = `mailto:okoyedindu@gmail.com?subject=${encodeURIComponent('Portfolio message from ' + f.get('name'))}&body=${encodeURIComponent(f.get('msg'))}`;
});
addEventListener('resize', () => { layout(); sky(); });
layout();
requestAnimationFrame(frame);
