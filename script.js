// ============ MINECRAFT — interactions dynamiques ============

// Nav : fond au scroll
const nav = document.getElementById('nav');
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 40);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Menu mobile
const burger = document.getElementById('burger');
burger.addEventListener('click', () => nav.classList.toggle('open'));
document.querySelectorAll('.nav-links a').forEach(a =>
  a.addEventListener('click', () => nav.classList.remove('open'))
);

// Révélation au scroll (IntersectionObserver)
const revealObserver = new IntersectionObserver(
  entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        entry.target.style.transitionDelay = `${Math.min(i * 90, 360)}ms`;
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
);
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// Parallaxe du hero (souris + scroll)
const hero = document.getElementById('hero');
const layers = document.querySelectorAll('.parallax-layer');
let mx = 0, my = 0, cx = 0, cy = 0;

hero.addEventListener('mousemove', e => {
  const r = hero.getBoundingClientRect();
  mx = (e.clientX - r.left) / r.width - 0.5;
  my = (e.clientY - r.top) / r.height - 0.5;
});
hero.addEventListener('mouseleave', () => { mx = 0; my = 0; });

function parallax() {
  cx += (mx - cx) * 0.06;
  cy += (my - cy) * 0.06;
  const scrollY = window.scrollY;
  layers.forEach(layer => {
    const speed = parseFloat(layer.dataset.speed);
    layer.style.transform =
      `translate3d(${cx * speed}px, ${cy * speed + scrollY * speed * 0.004}px, 0)`;
  });
  requestAnimationFrame(parallax);
}
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  requestAnimationFrame(parallax);
}

// Compteurs animés
const counterObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.count, 10);
      const duration = 1600;
      const start = performance.now();
      const tick = now => {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased);
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      counterObserver.unobserve(el);
    });
  },
  { threshold: 0.6 }
);
document.querySelectorAll('.stat-num').forEach(el => counterObserver.observe(el));

// Effet tilt sur les cartes
const cards = document.querySelectorAll('.card, .community-card, .feature');
cards.forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = `perspective(700px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg) translateY(-8px)`;
  });
  card.addEventListener('mouseleave', () => { card.style.transform = ''; });
});
