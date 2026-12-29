const root = document.documentElement;
const languageButton = document.querySelector('#language-toggle');
const themeButton = document.querySelector('#theme-toggle');
const yearLabel = document.querySelector('#year');

function readPreference(key) {
  try { return localStorage.getItem(key); } catch { return null; }
}

function savePreference(key, value) {
  try { localStorage.setItem(key, value); } catch { /* Preferences still work until this tab closes. */ }
}

function initAtomField() {
  const canvas = document.querySelector('#atom-field');
  const context = canvas?.getContext('2d');
  if (!canvas || !context) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pointer = { x: window.innerWidth * 0.72, y: window.innerHeight * 0.34 };
  const atom = { x: pointer.x, y: pointer.y };
  let width = 0;
  let height = 0;
  let frame = 0;

  function resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    paint(performance.now());
  }

  function paint(time) {
    context.clearRect(0, 0, width, height);
    if (!reducedMotion) {
      atom.x += (pointer.x - atom.x) * 0.065;
      atom.y += (pointer.y - atom.y) * 0.065;
    }

    const orbitCount = 3;
    for (let index = 0; index < orbitCount; index += 1) {
      const rotation = (index * Math.PI) / 3 + (reducedMotion ? 0 : time * 0.000045 * (index % 2 ? -1 : 1));
      const radiusX = 44 + index * 24;
      const radiusY = 17 + index * 13;
      context.save();
      context.translate(atom.x, atom.y);
      context.rotate(rotation);
      context.beginPath();
      context.ellipse(0, 0, radiusX, radiusY, 0, 0, Math.PI * 2);
      context.strokeStyle = 'rgba(209,120,58,0.12)';
      context.lineWidth = 1;
      context.stroke();
      const angle = reducedMotion ? index * 1.7 : time * (0.0005 + index * 0.00012) + index * 1.7;
      context.beginPath();
      context.arc(Math.cos(angle) * radiusX, Math.sin(angle) * radiusY, 2.2, 0, Math.PI * 2);
      context.fillStyle = 'rgba(225,145,91,0.36)';
      context.fill();
      context.restore();
    }

    context.beginPath();
    context.arc(atom.x, atom.y, 3, 0, Math.PI * 2);
    context.fillStyle = 'rgba(209,120,58,0.2)';
    context.fill();
  }

  function animate(time) {
    paint(time);
    frame = requestAnimationFrame(animate);
  }

  window.addEventListener('pointermove', (event) => {
    pointer.x = event.clientX;
    pointer.y = event.clientY;
  }, { passive: true });
  window.addEventListener('resize', resize, { passive: true });
  resize();
  if (!reducedMotion) frame = requestAnimationFrame(animate);
  window.addEventListener('pagehide', () => cancelAnimationFrame(frame), { once: true });
}

yearLabel.textContent = new Date().getFullYear();

function setLanguage(language) {
  const isPersian = language === 'fa';
  root.lang = isPersian ? 'fa' : 'en';
  root.dir = isPersian ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-en][data-fa]').forEach((element) => {
    const value = element.dataset[isPersian ? 'fa' : 'en'];
    if (value.includes('<')) element.innerHTML = value;
    else element.textContent = value;
  });
  languageButton.textContent = isPersian ? 'EN' : 'فا';
  languageButton.setAttribute('aria-label', isPersian ? 'Switch to English' : 'Switch to Persian');
  document.title = isPersian ? 'علیرضا خوشنویس — مهندس پلیمر' : 'Alireza Khoshnevis — Polymer Engineer';
  document.querySelectorAll('.filter').forEach((button) => {
    const key = button.dataset.filter;
    if (key === 'all') button.setAttribute('aria-label', isPersian ? 'نمایش همه پروژه‌ها' : 'Show all projects');
  });
  savePreference('portfolio-language', language);
}

languageButton.addEventListener('click', () => setLanguage(root.lang === 'fa' ? 'en' : 'fa'));

const savedTheme = readPreference('portfolio-theme');
if (savedTheme === 'light') root.dataset.theme = 'light';
themeButton.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  savePreference('portfolio-theme', root.dataset.theme);
});

document.querySelectorAll('.filter').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.filter').forEach((item) => item.classList.remove('active'));
    button.classList.add('active');
    const filter = button.dataset.filter;
    document.querySelectorAll('.project-card').forEach((card) => {
      card.hidden = filter !== 'all' && card.dataset.category !== filter;
    });
  });
});

setLanguage(readPreference('portfolio-language') || 'en');
initAtomField();
