/* ---------- LOADER ---------- */
window.addEventListener('load', () => {
  setTimeout(() => document.getElementById('loader').classList.add('hide'), 400);
});

/* ---------- NAVBAR SCROLL ---------- */
const navbar = document.getElementById('navbar');
const backTop = document.getElementById('backTop');
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  navbar.classList.toggle('scrolled', y > 40);
  backTop.classList.toggle('show', y > 500);
});
backTop.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));

/* ---------- MOBILE MENU ---------- */
const navToggle = document.getElementById('navToggle');
const mobileMenu = document.getElementById('mobileMenu');
navToggle.addEventListener('click', () => {
  mobileMenu.style.display = mobileMenu.style.display === 'block' ? 'none' : 'block';
});
mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobileMenu.style.display = 'none'));

/* ---------- SCROLL REVEAL ---------- */
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealEls.forEach(el => io.observe(el));

/* ---------- COUNTER ANIMATION ---------- */
const counters = document.querySelectorAll('.stat-number');
const counterIO = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.dataset.count, 10);
      const duration = 1600;
      const startTime = performance.now();
      function tick(now) {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(eased * target);
        if (progress < 1) requestAnimationFrame(tick);
        else el.textContent = target;
      }
      requestAnimationFrame(tick);
      counterIO.unobserve(el);
    }
  });
}, { threshold: 0.5 });
counters.forEach(el => counterIO.observe(el));

/* ---------- SERVICES SLIDER (drag + buttons) ---------- */
const slider = document.getElementById('serviceSlider');
document.getElementById('svcNext').addEventListener('click', () => slider.scrollBy({left: 320, behavior:'smooth'}));
document.getElementById('svcPrev').addEventListener('click', () => slider.scrollBy({left: -320, behavior:'smooth'}));

let isDown = false, startX, scrollLeft;
slider.addEventListener('mousedown', (e) => {
  isDown = true; startX = e.pageX - slider.offsetLeft; scrollLeft = slider.scrollLeft;
});
['mouseleave','mouseup'].forEach(ev => slider.addEventListener(ev, () => isDown = false));
slider.addEventListener('mousemove', (e) => {
  if (!isDown) return;
  e.preventDefault();
  const x = e.pageX - slider.offsetLeft;
  slider.scrollLeft = scrollLeft - (x - startX) * 1.3;
});

/* ---------- TESTIMONIALS SLIDER ---------- */
const testTrack = document.getElementById('testTrack');
const testSlides = document.querySelectorAll('.test-slide');
const testDotsWrap = document.getElementById('testDots');
let testIndex = 0;
testSlides.forEach((_, i) => {
  const dot = document.createElement('button');
  if (i === 0) dot.classList.add('active');
  dot.addEventListener('click', () => goToTest(i));
  testDotsWrap.appendChild(dot);
});
function goToTest(i) {
  testIndex = i;
  testTrack.style.transform = `translateX(${i * 100}%)`;
  [...testDotsWrap.children].forEach((d, idx) => d.classList.toggle('active', idx === i));
}
testTrack.style.direction = 'ltr';
function nextTest() {
  testIndex = (testIndex + 1) % testSlides.length;
  goToTest(testIndex);
}
let testTimer = setInterval(nextTest, 4500);
document.querySelector('.test-slider').addEventListener('mouseenter', () => clearInterval(testTimer));
document.querySelector('.test-slider').addEventListener('mouseleave', () => testTimer = setInterval(nextTest, 4500));

/* ---------- FAQ ACCORDION ---------- */
document.querySelectorAll('.faq-item').forEach(item => {
  const q = item.querySelector('.faq-q');
  const a = item.querySelector('.faq-a');
  q.addEventListener('click', () => {
    const isActive = item.classList.contains('active');
    document.querySelectorAll('.faq-item').forEach(other => {
      other.classList.remove('active');
      other.querySelector('.faq-a').style.maxHeight = null;
    });
    if (!isActive) {
      item.classList.add('active');
      a.style.maxHeight = a.scrollHeight + 'px';
    }
  });
});

/* ---------- APPOINTMENT FORM ---------- */
const apptForm = document.getElementById('apptForm');
const formNote = document.getElementById('formNote');
apptForm.addEventListener('submit', (e) => {
  e.preventDefault();
  formNote.classList.add('show');
  apptForm.reset();
  setTimeout(() => formNote.classList.remove('show'), 5000);
});

/* Ripple effect on submit button */
document.querySelector('.form-submit').addEventListener('click', function(e) {
  const btn = this;
  const rect = btn.getBoundingClientRect();
  const ripple = document.createElement('span');
  const size = Math.max(rect.width, rect.height);
  ripple.className = 'ripple';
  ripple.style.width = ripple.style.height = size + 'px';
  ripple.style.left = (e.clientX - rect.left - size/2) + 'px';
  ripple.style.top = (e.clientY - rect.top - size/2) + 'px';
  btn.appendChild(ripple);
  setTimeout(() => ripple.remove(), 650);
});

/* ---------- LUCIDE ICONS (fallback init if needed) ---------- */
if (window.lucide) lucide.createIcons();
