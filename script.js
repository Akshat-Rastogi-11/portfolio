// ===== Hero constellation canvas =====
(function () {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  let w, h;

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    w = rect.width;
    h = rect.height;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize);

  const ACCENT = { r: 192, g: 122, b: 80 };
  const NODE_COUNT = 28;
  const CONNECT_DIST = 130;

  const nodes = Array.from({ length: NODE_COUNT }, () => ({
    x: Math.random() * 520,
    y: Math.random() * 520,
    vx: (Math.random() - 0.5) * 0.35,
    vy: (Math.random() - 0.5) * 0.35,
    r: Math.random() * 2.2 + 1,
    pulse: Math.random() * Math.PI * 2,
  }));

  function draw() {
    ctx.clearRect(0, 0, w, h);

    // Draw connections
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < CONNECT_DIST) {
          const alpha = (1 - dist / CONNECT_DIST) * 0.18;
          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.strokeStyle = `rgba(${ACCENT.r},${ACCENT.g},${ACCENT.b},${alpha})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }

    // Draw nodes
    const t = performance.now() * 0.001;
    for (const n of nodes) {
      const glow = 0.3 + 0.3 * Math.sin(t * 1.2 + n.pulse);
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${ACCENT.r},${ACCENT.g},${ACCENT.b},${glow})`;
      ctx.fill();

      // Outer glow ring on larger nodes
      if (n.r > 2) {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r + 4, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${ACCENT.r},${ACCENT.g},${ACCENT.b},${glow * 0.25})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Update position
      n.x += n.vx;
      n.y += n.vy;
      if (n.x < 0 || n.x > w) n.vx *= -1;
      if (n.y < 0 || n.y > h) n.vy *= -1;
    }

    requestAnimationFrame(draw);
  }
  draw();
})();

// Email obfuscation — prevents bot scraping from HTML source
(function () {
  const u = 'rastogiakshat1999';
  const d = 'gmail.com';
  const addr = u + '@' + d;
  const link = document.getElementById('emailLink');
  const val = document.getElementById('emailValue');
  const footer = document.getElementById('footerEmail');
  if (link) link.href = 'mailto:' + addr;
  if (val) val.textContent = addr;
  if (footer) footer.href = 'mailto:' + addr;
})();

// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  navToggle.classList.toggle('active');
  navLinks.classList.toggle('nav__links--open');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navToggle.classList.remove('active');
    navLinks.classList.remove('nav__links--open');
  });
});

// Animated stat counters
function animateCounters() {
  document.querySelectorAll('.hero__stat-number').forEach(el => {
    const target = parseInt(el.dataset.target, 10);
    const duration = 1800;
    const start = performance.now();

    function tick(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const ease = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(target * ease);
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  });
}

// Trigger counters when hero stats are visible
const statsEl = document.querySelector('.hero__stats');
let statsCounted = false;

const statsObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !statsCounted) {
      statsCounted = true;
      animateCounters();
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

if (statsEl) statsObserver.observe(statsEl);

// Scroll reveal with stagger support
const revealTargets = document.querySelectorAll(
  '.section__label, .section__heading, .about__text, .about__details, ' +
  '.exp-card, .project-card, .skill-group, .contact__lead, .contact-link'
);

revealTargets.forEach(el => el.classList.add('reveal'));

// Add stagger class to parent grids
document.querySelectorAll('.exp__grid, .projects__grid, .skills__grid, .contact__links').forEach(grid => {
  grid.classList.add('reveal-stagger');
});

const revealObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal--visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
);

revealTargets.forEach(el => revealObserver.observe(el));

// Smooth active link highlight on scroll
const sections = document.querySelectorAll('.section');
const navAnchors = document.querySelectorAll('.nav__links a[href^="#"]');

const linkObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navAnchors.forEach(a => {
          a.style.color = a.getAttribute('href') === '#' + id ? '#fff' : '';
        });
      }
    });
  },
  { threshold: 0.3 }
);

sections.forEach(s => linkObserver.observe(s));
