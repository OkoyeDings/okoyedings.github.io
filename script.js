// Edit this list to add more sites: [title, description, url]
const projects = [
  ['Lotte Global Log', 'Shipping website', 'https://lottegloballog.com/'],
  ['Genlabs', 'Pharmaceutical store', 'http://genlabs.tr/'],
  ['Stock manager', 'Stock management system', 'http://genlabs.tr/'],
  ['Carlos Delivery Express', 'Gift delivery website', 'https://carlosdeliveryexpress.com/'],
  ['Dacq Judge', 'Celebrity portfolio website', 'http://dacqjudge.com/'],
  ['Spenagro', 'Agricultural website', 'https://www.spenagro.com/'],
];

const TURN = 72, RISE = 170, STEPS = 4; // 6 cards x 72° = a full 360° climb
const helix = document.getElementById('helix');
const section = document.getElementById('projects');
let radius = 0;

function add(el, angle, y) {
  el.dataset.a = angle;
  el.dataset.y = y;
  helix.appendChild(el);
}

projects.forEach(([title, text, url], i) => {
  const card = document.createElement('a');
  card.className = 'card';
  card.href = url;
  card.target = '_blank';
  card.rel = 'noopener';
  card.innerHTML = `<div class="shot"><img alt="Preview of ${title}" loading="lazy"
    src="https://image.thum.io/get/width/700/crop/600/${url}" onerror="this.remove()"></div>
    <h3>${title}</h3><p>${text}</p>`;
  add(card, i * TURN, i * RISE);
});

for (let s = -STEPS; s < projects.length * STEPS; s++) {
  const step = document.createElement('div');
  step.className = 'step';
  add(step, s * TURN / STEPS, s * RISE / STEPS);
}

function layout() {
  radius = Math.min(430, innerWidth * 0.55);
  for (const el of helix.children) {
    const isStep = el.className === 'step';
    el.style.transform = `rotateY(${el.dataset.a}deg) translateY(${+el.dataset.y + (isStep ? 165 : 0)}px) ` +
      `translateZ(${isStep ? radius * 0.8 : radius}px)` + (isStep ? ' rotateX(90deg)' : '');
  }
  update();
}

function update() {
  const p = Math.min(1, Math.max(0, (scrollY - section.offsetTop) / (section.offsetHeight - innerHeight)));
  const turned = p * (projects.length - 1) * TURN;
  const height = p * (projects.length - 1) * RISE;
  helix.style.transform = `translateZ(${-radius}px) translateY(${-height}px) rotateY(${-turned}deg)`;
  for (const el of helix.children) {
    const away = Math.abs(el.dataset.a - turned);
    el.style.opacity = Math.max(0, 1 - away / 260);
    if (el.className === 'card') el.style.pointerEvents = away < 36 ? 'auto' : 'none';
  }
  const total = scrollY / (document.body.scrollHeight - innerHeight);
  document.getElementById('ship').style.transform =
    `translate(${Math.sin(total * 12) * 20}px, ${80 + total * (innerHeight - 220)}px) rotate(180deg)`;
}

// Keyboard users: focusing a card scrolls the staircase to it
[...helix.querySelectorAll('.card')].forEach((card, i) => card.addEventListener('focus', () => {
  if (!card.matches(':focus-visible')) return;
  scrollTo(0, section.offsetTop + i / (projects.length - 1) * (section.offsetHeight - innerHeight));
}));

// Galaxy background
const canvas = document.getElementById('stars');
const ctx = canvas.getContext('2d');
const stars = Array.from({ length: 250 }, () => [Math.random(), Math.random(), Math.random() * 1.6 + 0.3]);
function drawStars() {
  canvas.width = innerWidth;
  canvas.height = innerHeight;
  ctx.fillStyle = '#e8ecff';
  for (const [x, y, r] of stars) {
    ctx.beginPath();
    ctx.arc(x * canvas.width, (((y * canvas.height - scrollY * r * 0.2) % canvas.height) + canvas.height) % canvas.height, r, 0, 7);
    ctx.fill();
  }
}

// 3D face: spins in when About appears, then follows the pointer
const face = document.getElementById('face');
const holo = document.getElementById('holo');
new IntersectionObserver(([e]) => face.classList.toggle('spin', e.isIntersecting), { threshold: 0.6 }).observe(holo);
holo.addEventListener('pointermove', e => {
  const b = holo.getBoundingClientRect();
  face.style.transform = `rotateY(${((e.clientX - b.left) / b.width - 0.5) * 50}deg) rotateX(${(0.5 - (e.clientY - b.top) / b.height) * 40}deg)`;
});
holo.addEventListener('pointerleave', () => (face.style.transform = ''));

// Stack shrinking slices of the portrait toward the viewer so the face bulges out in 3D
const bust = document.getElementById('bust');
for (let i = 1; i <= 10; i++) {
  const slice = bust.firstElementChild.cloneNode();
  const size = 1 - i * 0.065;
  const mask = `radial-gradient(ellipse ${42 * size}% ${36 * size}% at 51% 41%, #000 75%, transparent 100%)`;
  slice.alt = '';
  slice.style.maskImage = slice.style.webkitMaskImage = mask;
  slice.style.transform = `translateZ(${i * 4}px) scale(${(900 - i * 4) / 900})`;
  bust.appendChild(slice);
}

document.getElementById('form').addEventListener('submit', e => {
  e.preventDefault();
  const f = new FormData(e.target);
  location.href = `mailto:okoyedindu@gmail.com?subject=${encodeURIComponent('Portfolio message from ' + f.get('name'))}&body=${encodeURIComponent(f.get('msg'))}`;
});

addEventListener('scroll', () => { update(); drawStars(); }, { passive: true });
addEventListener('resize', () => { layout(); drawStars(); });
layout();
drawStars();
